#!/bin/bash

echo "ASTRAALI - ANALYYSIRAPORTTI" > analysis_report.txt

echo "" >> analysis_report.txt
echo "TUNNISTETUT OHJELMOINTIKIELET:" >> analysis_report.txt

find . -type f -name "*.js" | grep -q . && echo "- JavaScript" >> analysis_report.txt
find . -type f -name "*.ts" | grep -q . && echo "- TypeScript" >> analysis_report.txt
find . -type f -name "*.tsx" | grep -q . && echo "- TypeScript React" >> analysis_report.txt
find . -type f -name "*.py" | grep -q . && echo "- Python" >> analysis_report.txt
find . -type f -name "*.java" | grep -q . && echo "- Java" >> analysis_report.txt

echo "" >> analysis_report.txt
echo "SUUNNITTELUMALLIT:" >> analysis_report.txt

grep -R -q "getInstance\|static instance" src && echo "- Singleton" >> analysis_report.txt
grep -R -qi "create[A-Z]\|factory" src && echo "- Factory Method" >> analysis_report.txt
grep -R -qi "Strategy\|interface" src && echo "- Strategy" >> analysis_report.txt
grep -R -qi "notify\|subscribe\|observer" src && echo "- Observer" >> analysis_report.txt
grep -R -qi "Decorator\|wrap" src && echo "- Decorator" >> analysis_report.txt

cat analysis_report.txt
