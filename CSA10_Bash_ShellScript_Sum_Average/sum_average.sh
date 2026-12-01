#!/usr/bin/env bash

read -r -p "Enter the number of values: " n

if ! [[ "$n" =~ ^[0-9]+$ ]] || (( n <= 0 )); then
    echo "Please enter a positive integer for N."
    exit 1
fi

sum=0
for ((i = 1; i <= n; i++)); do
    read -r -p "Enter number $i: " value
    if ! [[ "$value" =~ ^-?[0-9]+$ ]]; then
        echo "Please enter a valid integer."
        exit 1
    fi
    sum=$((sum + value))
done

average=$(awk -v s="$sum" -v count="$n" 'BEGIN { printf "%.2f", s / count }')
echo "The sum is $sum and the average is $average"
