# 🔧 Instalación de Node.js en Windows

Tu proyecto está listo, pero necesitas instalar Node.js para ejecutarlo. Aquí está el proceso:

## Opción 1: Instalador Oficial (Más Fácil) ✅ RECOMENDADO

1. Ve a https://nodejs.org/
2. Descarga la versión **LTS (Long Term Support)** 
3. Haz doble clic en el instalador
4. Sigue el asistente de instalación (acepta los valores por defecto)
5. Al terminar, reinicia tu computadora

## Opción 2: Usando Chocolatey (Si tienes Chocolatey instalado)

```powershell
choco install nodejs -y
```

## Verificar la Instalación

Abre PowerShell o Command Prompt y ejecuta:

```powershell
node -v
npm -v
```

Deberías ver versiones de Node.js (v16.0.0 o superior) y npm (v7.0.0 o superior).

## Próximos Pasos Después de Instalar Node.js

1. Abre PowerShell o Command Prompt
2. Navega a tu carpeta del proyecto:
   ```powershell
   cd "C:\Users\arias\Desktop\PAGINAS WEB PARA VENDER\TOWNHOUSE INMOBILIARIA"
   ```

3. Instala las dependencias:
   ```powershell
   npm install
   ```

4. Inicia el servidor de desarrollo:
   ```powershell
   npm run dev
   ```

5. Abre tu navegador en http://localhost:3000

## 🎉 ¡Listo!

Tu landing page estará corriendo en tiempo real. Cualquier cambio que hagas se reflejará automáticamente en el navegador.

## Troubleshooting

**"npm: El término no se reconoce"**
- Reinicia PowerShell/Command Prompt después de instalar Node.js
- Si persiste, reinicia tu computadora

**"Port 3000 is already in use"**
- Otro proceso está usando el puerto 3000
- Ejecuta: `npm run dev -- -p 3001` para usar otro puerto

**Problema de permisos en Windows**
- Abre PowerShell como administrador y ejecuta los comandos nuevamente
