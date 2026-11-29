# MécaVision

Le diagnostic auto qui sait avant le garage : diagnostic OBD2 (ELM327 Bluetooth LE ou USB), photo et son, historique d’entretien, factures des mécaniciens et des garages, vendeurs de pièces les plus proches, rappels d’entretien.

- Site et téléchargements : https://gorane675-ship-it.github.io/mecavision/
- Version web : https://gorane675-ship-it.github.io/mecavision/app/

## Organisation
- `web/` : site de téléchargement (vidéo, boutons) et `web/app/` l’application (un seul fichier HTML).
- `mobile/` : projet Capacitor pour Android (APK) et iPhone.
- `desktop/` : programme Windows et Mac (Electron).
- `.github/workflows/build.yml` : à chaque envoi sur `main`, GitHub compile l’APK, l’IPA, l’exe Windows et le dmg Mac, les publie dans « Releases » et met le site en ligne.

## Serveur
Base de données Supabase (tables `mv_*`, accès uniquement par fonctions vérifiées par jeton). L’IA dans les applications installées passe par la fonction `mv-ai` : ajoutez le secret `ANTHROPIC_API_KEY` dans Supabase → Edge Functions → Secrets pour l’activer.

## Signature Android (recommandé)
Sans signature, l’APK est signé en mode « debug » : il s’installe, mais chaque nouvelle version demande de désinstaller la précédente. Ajoutez les secrets `ANDROID_KEYSTORE_B64` et `ANDROID_KEYSTORE_PASSWORD` dans Settings → Secrets and variables → Actions pour signer définitivement.
