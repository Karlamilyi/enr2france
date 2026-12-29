# Bascule DNS OVH – enr2france.com

## Adresse à confirmer

Les anciennes captures OVH montrent que les entrées A du précédent site utilisaient **51.38.227.22**. C'est une piste, pas une preuve de l'adresse actuelle de vps-c5149edd. Vérifie l'IPv4 publique dans le Manager OVHcloud, rubrique VPS > vps-c5149edd > Informations générales. Sur le VPS : `ip -4 addr show scope global`. Utilise l'adresse IP publique attribuée dans le Manager, pas une IP privée ou de tunnel.

## État cible

| Sous-domaine | Type | Cible | TTL |
|---|---|---|---|
| @ | A | IP_VPS_CONFIRMÉE | 300 s si accepté |
| www | A | IP_VPS_CONFIRMÉE | 300 s si accepté |

Si le Manager confirme 51.38.227.22, utiliser **51.38.227.22 pour les deux A**. Deux A explicites simplifient la bascule ; ne pas laisser un CNAME au même nom que l'enregistrement A. Variante possible : www CNAME enr2france.com. au lieu du second A, seulement si aucun autre enregistrement au nom exact www n'existe.

## Ordre des opérations

1. Sauvegarder/exporter la zone DNS actuelle (vue texte OVH), noter le TTL et exporter/sauvegarder les dossiers historiques ; ne pas supprimer l'ancien Site. Si possible réduire le TTL avant la migration, attendre le TTL précédent.
2. Tester Apache + Node en HTTPS sur le VPS **avant** de modifier le DNS (voir README et curl --resolve).
3. Dans OVHcloud : Web Cloud > Domaines & DNS > enr2france.com > Zone DNS. Vérifier les entrées actuelles, ne pas se fier à une capture périmée.
4. Supprimer/remplacer **uniquement** les anciennes entrées web A/AAAA à la racine @ qui pointent vers la plateforme précédente. Lors de la précédente passation, les A observés étaient 162.159.143.30 et 172.66.3.26. Créer/garder exactement un A @ vers l'IP VPS confirmée. Ne pas conserver les A Cloudflare en parallèle.
5. Pour www, supprimer/remplacer le CNAME `custom-domains.chatgpt.site.` (si toujours présent), puis créer l'enregistrement A www vers la même IP. Si des AAAA web existent, n'en conserver que ceux correspondant à une IPv6 du VPS explicitement configurée et testée ; sinon retirer les AAAA obsolètes.
6. Conserver les entrées MX, SPF, DKIM, DMARC, NS, SRV, autoconfig/autodiscover et les sous-domaines non web. Ne pas réinitialiser la zone. Les TXT de vérification "_openai-site-verification.www" et "_cf-custom-hostname" ne routent pas le trafic : les laisser pendant la transition/rollback, et les retirer seulement après validation et décision de détacher l'ancien Site. Les anciens TXT de redirection OVH `1|www.enr2france.com`, `3|welcome` ou `3|bienvenue` ne doivent être modifiés que si leur fonction est confirmée et si nécessaire ; ils ne sont pas les entrées MX. Un ftp CNAME pointant vers @ suivra son changement d'IP : vérifier si FTP est encore utilisé.
7. Attendre la propagation dépendante du TTL et comparer les résolveurs :

```bash
dig +short A enr2france.com
dig +short A www.enr2france.com
dig +short AAAA enr2france.com
dig +short AAAA www.enr2france.com
dig +short MX enr2france.com
dig @1.1.1.1 +short A enr2france.com
dig @8.8.8.8 +short A www.enr2france.com
curl -I https://enr2france.com/
curl -I https://www.enr2france.com/
curl -i https://enr2france.com/dossiers
```

Le site doit servir le nouveau frontend et /dossiers rediriger vers /connexion, pas vers /signin-with-chatgpt. Tester un dépôt fictif et vérifier les e-mails OVH.

## Retour arrière

Si une anomalie est détectée, restaurer les seuls enregistrements web précédents depuis la sauvegarde exacte de la zone. Ne pas supprimer le nouveau serveur ni l'ancien Site : tenir compte des demandes susceptibles d'être arrivées sur les deux infrastructures pendant la propagation DNS. Vérifier également l'état du certificat de l'ancien hébergement. Après une période stable et récupération contrôlée des données, l'ancien domaine personnalisé ChatGPT Sites pourra être détaché par le propriétaire si souhaité.

Aucune modification de DNS n'est effectuée par ce paquet.
