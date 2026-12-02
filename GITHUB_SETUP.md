# Configurar GitHub y Compilar APK

## Paso 1: Crear repositorio en GitHub
1. Ir a https://github.com/new
2. Nombre: `brawl-game` (o el que prefieras)
3. Crear repositorio (vacío)

## Paso 2: Pushear código
```bash
cd /home/user/brawl-game

# Reemplazar OWNER con tu usuario/organización
git remote add origin https://github.com/OWNER/brawl-game.git
git branch -M main
git push -u origin main
```

## Paso 3: GitHub Actions compilará automáticamente
- Esperar a que termine el workflow en la pestaña "Actions"
- Descargar APK desde "Releases" > `apk-latest`

---

**El APK se compila automáticamente cada vez que haces push** (ver `.github/workflows/build-apk.yml`)
