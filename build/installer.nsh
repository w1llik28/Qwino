!macro customInstall
  WriteRegStr HKCU "Software\Classes\Qwino" "" "URL:Qwino"
  WriteRegStr HKCU "Software\Classes\Qwino" "URL Protocol" ""
  WriteRegStr HKCU "Software\Classes\Qwino\shell\open\command" "" "$\"$INSTDIR\Qwino.exe$\" $\"%1$\""

  WriteRegStr HKCU "Software\Classes\http\OpenWithProgids" "Qwino" ""
  WriteRegStr HKCU "Software\Classes\https\OpenWithProgids" "Qwino" ""
  WriteRegStr HKCU "Software\Classes\.html\OpenWithProgids" "Qwino" ""
  WriteRegStr HKCU "Software\Classes\.htm\OpenWithProgids" "Qwino" ""
  WriteRegStr HKCU "Software\Classes\.pdf\OpenWithProgids" "Qwino" ""

  WriteRegStr HKCU "Software\Clients\StartMenuInternet\Qwino" "" "Qwino"
  WriteRegStr HKCU "Software\Clients\StartMenuInternet\Qwino\shell\open\command" "" "$\"$INSTDIR\Qwino.exe$\""
  WriteRegStr HKCU "Software\Clients\StartMenuInternet\Qwino\Capabilities" "ApplicationName" "Qwino"
  WriteRegStr HKCU "Software\Clients\StartMenuInternet\Qwino\Capabilities" "ApplicationDescription" "Webový prohlížeč s lokálním Ollama asistentem"
  WriteRegStr HKCU "Software\Clients\StartMenuInternet\Qwino\Capabilities" "ApplicationIcon" "$INSTDIR\Qwino.exe,0"
  WriteRegStr HKCU "Software\Clients\StartMenuInternet\Qwino\Capabilities\FileAssociations" ".html" "Qwino"
  WriteRegStr HKCU "Software\Clients\StartMenuInternet\Qwino\Capabilities\FileAssociations" ".htm" "Qwino"
  WriteRegStr HKCU "Software\Clients\StartMenuInternet\Qwino\Capabilities\FileAssociations" ".pdf" "Qwino"
  WriteRegStr HKCU "Software\Clients\StartMenuInternet\Qwino\Capabilities\URLAssociations" "http" "Qwino"
  WriteRegStr HKCU "Software\Clients\StartMenuInternet\Qwino\Capabilities\URLAssociations" "https" "Qwino"
  WriteRegStr HKCU "Software\RegisteredApplications" "Qwino" "Software\Clients\StartMenuInternet\Qwino\Capabilities"
!macroend

!macro customUnInstall
  DeleteRegKey HKCU "Software\Clients\StartMenuInternet\Qwino"
  DeleteRegValue HKCU "Software\RegisteredApplications" "Qwino"
  DeleteRegKey HKCU "Software\Classes\Qwino"
  DeleteRegValue HKCU "Software\Classes\http\OpenWithProgids" "Qwino"
  DeleteRegValue HKCU "Software\Classes\https\OpenWithProgids" "Qwino"
  DeleteRegValue HKCU "Software\Classes\.html\OpenWithProgids" "Qwino"
  DeleteRegValue HKCU "Software\Classes\.htm\OpenWithProgids" "Qwino"
  DeleteRegValue HKCU "Software\Classes\.pdf\OpenWithProgids" "Qwino"
!macroend
