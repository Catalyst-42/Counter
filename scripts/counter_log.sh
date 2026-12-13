#!/bin/bash

SOURCE="./logs/counter.txt"
DESTINATION="./logs/counter_log.jsonl"
DATE=$(date -I seconds)
COUNTER=$(cat "$SOURCE")

printf \
    '{"date": "%s", "counter": %s}\n' \
    "$DATE" "$COUNTER" \
    >> "$DESTINATION"
