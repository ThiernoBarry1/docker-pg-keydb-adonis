
# Usage: ./wait-for.sh host:port [host:port ...] -- command_to_run
# Exemple: ./wait-for.sh postgres:5432 keydb:6379 -- pnpm run dev:docker
#!/bin/sh
set -e

found_double_dash=false
services=""
cmd=""

# Séparer services et commande
for arg in "$@"; do
  if [ "$arg" = "--" ]; then
    found_double_dash=true
    continue
  fi

  if [ "$found_double_dash" = false ]; then
    services="$services $arg"
  else
    cmd="$cmd $arg"
  fi
done

if [ -z "$cmd" ]; then
  echo "Erreur: aucune commande à exécuter après '--'"
  exit 1
fi

# Attendre chaque service
for hostport in $services; do
  host=$(echo "$hostport" | cut -d: -f1)
  port=$(echo "$hostport" | cut -d: -f2)
  echo "En attente de $host:$port..."
  until nc -z "$host" "$port"; do
    >&2 echo "En attente de $host:$port..."
    sleep 1
  done
  echo "$host:$port OK"
done

# Exécuter la commande finale
echo "Démarrage de la commande: $cmd"
exec $cmd
