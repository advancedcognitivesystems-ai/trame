#!/bin/bash
# Runs the generation of Trame that the project in the current directory pins: trame.mjs, beside this file, does it
# (since g172: each generation is frozen with it, and one installed from npm gives it as its command, npx trame).
#   ./trame.sh <command> [arguments]   runs the pinned generation on the project
#   ./trame.sh --restore               installs, in the generation's folder, the packages it was frozen with
#   ../trame/trame.sh init "Title" --by <owner>   starts a project here, with the generation Trame pins
exec node "$(dirname "$0")/trame.mjs" "$@"
