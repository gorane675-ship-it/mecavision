Unicode true
!include "MUI2.nsh"
Name "MécaVision"
OutFile "dist/MecaVision-Windows-Setup.exe"
InstallDir "$LOCALAPPDATA\Programs\MecaVision"
RequestExecutionLevel user
SetCompressor /SOLID lzma
!define MUI_ICON "build\icon.ico"
!define MUI_UNICON "build\icon.ico"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN "$INSTDIR\MecaVision.exe"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "French"
VIProductVersion "2.0.0.0"
VIAddVersionKey /LANG=${LANG_FRENCH} "ProductName" "MécaVision"
VIAddVersionKey /LANG=${LANG_FRENCH} "FileDescription" "Installation de MécaVision"
VIAddVersionKey /LANG=${LANG_FRENCH} "FileVersion" "2.0.0"
VIAddVersionKey /LANG=${LANG_FRENCH} "LegalCopyright" "N'goran Landry"
Section "MécaVision"
  SetOutPath "$INSTDIR"
  File /r "dist\win-unpacked\*.*"
  WriteUninstaller "$INSTDIR\Desinstaller.exe"
  CreateDirectory "$SMPROGRAMS\MécaVision"
  CreateShortcut "$SMPROGRAMS\MécaVision\MécaVision.lnk" "$INSTDIR\MecaVision.exe" "" "$INSTDIR\icon.ico"
  CreateShortcut "$DESKTOP\MécaVision.lnk" "$INSTDIR\MecaVision.exe" "" "$INSTDIR\icon.ico"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MecaVision" "DisplayName" "MécaVision"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MecaVision" "DisplayIcon" "$INSTDIR\icon.ico"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MecaVision" "DisplayVersion" "2.0.0"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MecaVision" "Publisher" "MécaVision"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MecaVision" "UninstallString" "$\"$INSTDIR\Desinstaller.exe$\""
SectionEnd
Section "Uninstall"
  Delete "$DESKTOP\MécaVision.lnk"
  RMDir /r "$SMPROGRAMS\MécaVision"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\MecaVision"
SectionEnd
