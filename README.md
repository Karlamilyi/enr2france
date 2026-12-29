# ENR 2 FRANCE – version autonome VPS OVH

**Base :** code de la version 14 publiée, commit ChatGPT Sites `b1672f4dc8dcc5b9cf3bdae1517197e111706a94`. L'ancien dépôt GitHub indiqué n'a pas pu être cloné à cause d'un problème de certificat dans l'environnement de travail. Cette version constitue un remplacement autonome du site, pas une modification poussée vers GitHub. Les contenus et visuels du site en production sont conservés.

## Architecture

- Node.js 24 LTS (ou 24+, tester les nouvelles versions avant mise en production) ; HTTP natif, SQLite natif (`node:sqlite`). **Aucune dépendance npm externe ni build requis.**
- Apache reverse proxy TLS vers `127.0.0.1:10000` ; le port applicatif ne doit pas être publié sur Internet.
- UI publique dans `public/` (HTML, CSS, JS), back-office privé dans `server/`.
- Compte administrateur unique défini dans `.env`. Aucun parcours d'inscription, pas de dépendance à ChatGPT.
- Sessions côté serveur en SQLite : jeton aléatoire et empreinte en base, cookies HttpOnly, SameSite=Strict, Secure en prod, durée maximale configurable (8 h par défaut).
- Fichiers privés dans `DATA_DIR/uploads/`, métadonnées et sessions dans `DATA_DIR/enr2france.sqlite` ; jamais sous `public/`.
- 50 documents au total, toutes catégories confondues, 100 Mo par fichier, 5 Go par demande. Blocs de 10 Mo, reprise sur la même page, retry idempotent, contrôle de taille et signature de format. Les dossiers non finalisés expirent après 24 h et sont nettoyés périodiquement.
- Limite de 6 blocs en traitement simultané, un seul processus backend par répertoire de données. Le quota global par défaut de 20 Go et la réserve de 2 Go de disque sont configurables (adapter au VPS). Les dossiers en attente réservent leur espace.
- Les documents ne sont visibles/téléchargeables qu'après finalisation et authentification. Pas de notification e-mail automatique dans cette livraison.

## 1. Démarrage local et tests

Node 24 est nécessaire pour SQLite natif. Vérifier `node -v`. Décompresser puis :

```bash
cd enr2france-vps
npm ci
npm test
npm run check
cp .env.example .env
chmod 600 .env
```

Générer le hash du mot de passe **sans mettre le mot de passe en clair dans la commande ou le dépôt** (Bash) :

```bash
read -rsp 'Mot de passe administrateur (16 caractères min.) : ' ADMIN_PASS; echo
printf '%s' "$ADMIN_PASS" | npm run --silent hash-password
unset ADMIN_PASS
```

Copier la chaîne `scrypt$32768$8$1$...` affichée dans `ADMIN_PASSWORD_HASH=` du fichier `.env`. Ne pas sourcer le fichier avec Bash (les dollars du hash doivent rester littéraux). L'appli charge le fichier via Node. Le hash scrypt n'est pas le mot de passe mais doit rester confidentiel.

Pour les tests locaux, remplacer dans `.env` :

```dotenv
PORT=10000
PUBLIC_ORIGINS=http://127.0.0.1:10000
TRUST_APACHE_PROXY=false
COOKIE_SECURE=false
DATA_DIR=./data
```

Conserver ADMIN_USERNAME, ADMIN_PASSWORD_HASH et les paramètres de stockage. Puis :

```bash
npm start
```

Ouvrir http://127.0.0.1:10000 et http://127.0.0.1:10000/dossiers. Modifier le hash ou l'identifiant invalide les anciennes sessions dès le redémarrage. Le serveur n'accepte pas les cookies non sécurisés si une origine HTTPS est configurée.

## 2. Déploiement OVH (Ubuntu + Apache existants)

**Ne pas basculer le DNS avant les vérifications, la sauvegarde et la récupération des documents historiques.** Ne pas écraser le précédent service sans identifier sa procédure de démarrage et le port utilisé. Ce document suppose que le service final peut utiliser le port 10000 indiqué dans la configuration Apache fournie.

1. Vérifier les ressources et le service qui écoute actuellement :

```bash
node -v
command -v node
df -h
free -h
sudo ss -ltnp | grep ':10000' || true
sudo certbot certificates
```

Installer Node 24 LTS depuis une source officielle si nécessaire. L'unité systemd suppose `/usr/bin/node` ; adapter au vrai chemin absolu accessible à l'utilisateur système, pas à un nvm dans un répertoire personnel.

2. Créer un utilisateur de service non privilégié et les répertoires :

```bash
id enr2france >/dev/null 2>&1 || sudo useradd --system --no-create-home --shell /usr/sbin/nologin enr2france
sudo install -d -o root -g root -m 755 /opt/enr2france
sudo install -d -o enr2france -g enr2france -m 700 /var/lib/enr2france
```

3. Depuis le dossier décompressé, transférer les fichiers (aucun secret ou dossier client dans Git). Ne pas utiliser `--delete` si tu n'as pas au préalable archivé l'ancien répertoire.

```bash
sudo rsync -a --exclude '.env' --exclude '.git' --exclude 'data/' ./ /opt/enr2france/
sudo chown -R root:root /opt/enr2france
sudo install -o root -g enr2france -m 640 /opt/enr2france/.env.example /opt/enr2france/.env
sudoedit /opt/enr2france/.env
```

**Une mise à jour ultérieure ne doit surtout pas recréer le .env**. La commande install ci-dessus est réservée à la première installation. Pour le serveur final :

```dotenv
PORT=10000
PUBLIC_ORIGINS=https://enr2france.com,https://www.enr2france.com
TRUST_APACHE_PROXY=true
COOKIE_SECURE=true
ADMIN_USERNAME=admin
ADMIN_PASSWORD_HASH=REMPLACER_PAR_LE_HASH_GENERE
DATA_DIR=/var/lib/enr2france
STORAGE_QUOTA_BYTES=20000000000
MIN_FREE_BYTES=2000000000
SESSION_HOURS=8
```

Générer le hash comme à l'étape 1 avant de lancer le serveur. Le service refuse de démarrer en cas de hash absent, incorrect ou de configuration dangereuse. Adapter le quota à la capacité réelle de `df -h /var/lib/enr2france` ; aucun dossier de 5 Go n'est garanti si l'espace est insuffisant.

4. Quand l'ancien processus a été sauvegardé et identifié, arrêter uniquement le service précédent concerné (ne pas tuer arbitrairement un PID ni toucher d'autres sites). Installer l'unité systemd :

```bash
sudo install -m 644 /opt/enr2france/deploy/systemd/enr2france.service /etc/systemd/system/enr2france.service
# Adapter ExecStart si nécessaire avant démarrage.
sudo systemctl daemon-reload
sudo systemctl enable --now enr2france
sudo systemctl status enr2france --no-pager
curl -fsS -H 'Host: enr2france.com' http://127.0.0.1:10000/healthz
```

Résultat attendu : `{"status":"ok"}`. Logs : `sudo journalctl -u enr2france -f` (sans corps de requête ni identifiants). Le code reste en lecture seule pour le service ; les données sont écrites dans `/var/lib/enr2france`.

## 3. Apache

Les deux fichiers correspondent à tes VirtualHosts, avec redirection HTTP canonique, reverse proxy, en-têtes proxy écrasés par Apache ainsi qu'une limite de 11 Mo **par requête HTTP** (chaque fragment est de 10 Mo). Conserver le certificat existant s'il est valide pour les deux domaines. Ne pas mettre les clés TLS dans Git.

Sauvegarder les configurations actuelles puis :

```bash
stamp=$(date +%Y%m%d-%H%M%S)
sudo cp -a /etc/apache2/sites-available/enr2france.com.conf "/etc/apache2/sites-available/enr2france.com.conf.bak-$stamp"
sudo cp -a /etc/apache2/sites-available/enr2france.com-le-ssl.conf "/etc/apache2/sites-available/enr2france.com-le-ssl.conf.bak-$stamp"
sudo a2enmod proxy proxy_http ssl headers alias
sudo install -m 644 /opt/enr2france/deploy/apache/enr2france.com.conf /etc/apache2/sites-available/enr2france.com.conf
sudo install -m 644 /opt/enr2france/deploy/apache/enr2france.com-le-ssl.conf /etc/apache2/sites-available/enr2france.com-le-ssl.conf
sudo a2ensite enr2france.com.conf enr2france.com-le-ssl.conf
sudo apache2ctl configtest
# Seulement si Syntax OK :
sudo systemctl reload apache2
```

Vérifier que le bloc SSL utilise un certificat LetsEncrypt valide, que les deux SAN sont présents et que le renouvellement fonctionne. Si le certificat a expiré, renouveler/émettre un certificat valide avant bascule (DNS-01 si le domaine pointe encore ailleurs). Ne pas contourner les erreurs TLS avec `curl -k`.

Le port 10000 doit rester en loopback ; seuls les ports HTTP/HTTPS et l'accès SSH nécessaire doivent être autorisés selon la politique pare-feu existante. Ne pas changer le firewall d'autres services sans inventaire.

## 4. Tester avant la bascule DNS

Depuis une machine externe, remplacer la valeur par l'IPv4 publique confirmée du VPS :

```bash
VPS_IP='REMPLACER_PAR_IP_VPS'
curl -I --resolve "enr2france.com:443:$VPS_IP" https://enr2france.com/
curl -I --resolve "www.enr2france.com:443:$VPS_IP" https://www.enr2france.com/
curl -i --resolve "enr2france.com:443:$VPS_IP" https://enr2france.com/dossiers
```

Le dernier doit donner un HTTP 303 vers /connexion. Pour tester dans le navigateur, utiliser temporairement un fichier hosts local pointant les deux noms vers l'IP confirmée, puis le restaurer. Effectuer un vrai dépôt **synthétique**, se connecter, télécharger et supprimer, tester sur mobile et sur www/zone apex. Tester également une charge représentative du trafic attendu. Aucun fichier client réel n'est nécessaire aux tests.

## 5. DNS OVH

Voir `deploy/DNS-OVH.md` : plan de remplacement des seules entrées web, vérifications et instructions de retour arrière. Ne pas modifier le DNS tant que le nouveau VPS ne répond pas correctement en HTTPS. La messagerie reste chez OVH.

## 6. Routes

| Méthode | Route | Authentification |
|---|---|---|
| GET | / | Publique |
| GET | /healthz | Publique (état minimal) |
| GET | /connexion | Publique |
| POST | /api/auth/login | Identifiant + mot de passe |
| POST | /api/auth/logout | Session + origine |
| GET | /dossiers | Session admin (sinon redirection) |
| GET | /dossiers/fichier/:id | Session admin, dossier finalisé |
| POST | /dossiers/supprimer/:id | Session admin + origine |
| POST | /api/audit/start | Publique + origine autorisée, limites et réservation espace |
| PUT | /api/audit/:id/file/:fileId/:partNo | Jeton de dépôt + origine |
| POST | /api/audit/:id/finish | Jeton de dépôt + origine |

Pas de register ni de route permettant de modifier le compte public. En prod, Apache doit écraser X-Real-IP ; l'appli n'utilise pas X-Forwarded-For fourni par un client. Authentification par cookie de session opaque ; un en-tête d'identité OpenAI ne donne aucun droit.

## 7. Données existantes et sauvegardes

Cette archive ne contient **aucune demande ni pièce jointe réelle** et ne migre pas automatiquement D1/R2. Avant de couper le domaine, télécharger/exporter les dossiers historiques avec le compte propriétaire sur l'ancien back-office. Conserver l'ancien Site et son URL native tant que l'export, le rapprochement et la conservation des données ne sont pas validés. Si une importation est nécessaire, utiliser un export autorisé des métadonnées et des documents avec une procédure séparée, testée ; ne pas recopier une base D1 brute dans le nouveau schéma. L'ancien site ne doit pas être supprimé pendant la transition.

Les données sont sur un disque unique : prévoir des sauvegardes chiffrées hors VPS et les tester. Pour une sauvegarde cohérente hors ligne (courte indisponibilité, à planifier), arrêter le service et archiver **tout** /var/lib/enr2france, puis redémarrer. Protéger l'archive et transférer vers une destination de sauvegarde autorisée/chiffrée :

```bash
# Exécuter sur un volume de sauvegarde privé adapté, avec droits restrictifs.
sudo systemctl stop enr2france
sudo sh -c 'umask 077; tar -C /var/lib -czf /var/backups/enr2france-$(date +%F-%H%M).tar.gz enr2france'
sudo systemctl start enr2france
```

Ne pas archiver le stockage en clair sur un service public. Pour une restauration, arrêter le service, préserver la version courante, restaurer le dossier entier (base SQLite + fichiers), appliquer les propriétaires et droits, vérifier les dossiers, puis redémarrer. Sauvegarder le .env séparément dans un gestionnaire de secrets ; ne pas inclure les secrets dans Git.

## 8. Vérifications et limites

- Tests d'intégration automatisés (`npm test`) : 50 PDF dans une catégorie, dépassement 51, validation format et taille, refus de traversal, quota, multi-blocs 10 Mo, retry, finalisation, refus anonyme, cookie admin, compte sans register, téléchargement, suppression, logout, dépôt sans pièce jointe.
- La vérification visuelle Chromium n'a pas pu être terminée dans l'environnement de travail (binaire navigateur manquant) ; vérifier l'interface d'ajout sur ordinateur et mobile pendant la recette VPS.
- La totalité des 5 Go simultanés n'a pas été chargée pendant les tests. Effectuer un test réaliste sur le VPS avant mise en service. Les systèmes Apache, systemd et DNS fournis sont des fichiers de déploiement, non activés ni testés sur le VPS réel.
- Pas de contrôle antivirus réel : la signature de type n'est pas une analyse de sécurité. Ajouter une quarantaine/ClamAV appropriée avant traitement de nombreux documents sensibles.
- Le serveur applique contrôle d'origine, limites, quota et cookies sécurisés ; l'origine n'est pas une preuve d'identité pour un client HTTP. Ajouter CAPTCHA/anti-bot au besoin, MFA ou restriction d'accès admin, supervision et alertes de disque, sauvegardes chiffrées et plan de rétention.
- Le quota est une limite logique des documents (réservés ou finalisés), pas un quota du système de fichiers. Le stockage des fichiers et la base sont protégés par droits Linux, sans chiffrement applicatif spécifique. Confirmer les exigences de confidentialité, de rétention et mentions légales avec ENR 2 FRANCE.
- Cette architecture est volontairement monoprocessus / monodisques ; ne pas lancer plusieurs workers Node ni partager la base avec un réseau de fichiers sans revoir les verrous, la concurrence et les sauvegardes.
- Aucune action effective sur OVH, Apache, GitHub, Cloudflare ou ChatGPT Sites n'a été effectuée.
