#!/usr/bin/env bash
set -euo pipefail

export DISPLAY=:1

if ! pgrep -f '[X]vfb :1' >/dev/null; then
  Xvfb :1 -screen 0 1440x900x24 -ac +extension GLX +render -noreset >/tmp/droidview-xvfb.log 2>&1 &
fi

for _ in {1..20}; do
  if xdpyinfo -display :1 >/dev/null 2>&1; then
    break
  fi
  sleep 0.5
done

if ! pgrep -x openbox >/dev/null; then
  openbox --display :1 >/tmp/droidview-openbox.log 2>&1 &
fi

if ! pgrep -f '[x]11vnc.*5900' >/dev/null; then
  x11vnc -display :1 -localhost -nopw -forever -shared -rfbport 5900 -quiet >/tmp/droidview-x11vnc.log 2>&1 &
fi

if ! pgrep -f '[w]ebsockify.*6080' >/dev/null; then
  websockify --web=/usr/share/novnc 0.0.0.0:6080 127.0.0.1:5900 >/tmp/droidview-websockify.log 2>&1 &
fi

echo "Remote desktop services started. Open forwarded port 6080 and connect with noVNC."
