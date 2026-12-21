
#!/bin/bash

# ASTRAALI - Repository Analysis

REPORT="analysis_report.txt"

echo "====================================" > "$REPORT"
echo "ASTRAALI - REPOSITORY ANALYSIS" >> "$REPORT"
echo "====================================" >> "$REPORT"

echo ""
echo "ASTRAALI - REPOSITORY ANALYSIS"
echo "===================================="

# 1. TUNNISTETAAN OHJELMOINTIKIELET

echo "" >> "$REPORT"
echo "Detected languages:" >> "$REPORT"

echo ""
echo "Detected languages:"

if find . -type f -name "*.html" -not -path "./.git/*" | grep -q .; then
    echo "- HTML" | tee -a "$REPORT"
fi

if find . -type f -name "*.css" -not -path "./.git/*" | grep -q .; then
    echo "- CSS" | tee -a "$REPORT"
fi

if find . -type f -name "*.js" -not -path "./.git/*" | grep -q .; then
    echo "- JavaScript" | tee -a "$REPORT"
fi

if find . -type f -name "*.ts" -not -path "./.git/*" | grep -q .; then
    echo "- TypeScript" | tee -a "$REPORT"
fi

if find . -type f -name "*.py" -not -path "./.git/*" | grep -q .; then
    echo "- Python" | tee -a "$REPORT"
fi

if find . -type f -name "*.sh" -not -path "./.git/*" | grep -q .; then
    echo "- Shell" | tee -a "$REPORT"
fi

# 2. ETSITÄÄN SUUNNITTELUMALLEJA

echo "" >> "$REPORT"
echo "Design patterns detected:" >> "$REPORT"

echo ""
echo "Design patterns detected:"

if grep -R -n -E "getInstance|static instance" \
    --include="*.js" --include="*.ts" --include="*.py" . \
    --exclude-dir=.git; then
    echo "- Singleton" | tee -a "$REPORT"
else
    echo "- Singleton: Not detected" | tee -a "$REPORT"
fi

if grep -R -n -E "create[A-Z]|factory" \
    --include="*.js" --include="*.ts" --include="*.py" . \
    --exclude-dir=.git; then
    echo "- Factory Method" | tee -a "$REPORT"
else
    echo "- Factory Method: Not detected" | tee -a "$REPORT"
fi

if grep -R -n -E "Strategy|interface" \
    --include="*.js" --include="*.ts" --include="*.py" . \
    --exclude-dir=.git; then
    echo "- Strategy" | tee -a "$REPORT"
else
    echo "- Strategy: Not detected" | tee -a "$REPORT"
fi

if grep -R -n -E "notify|subscribe|observer" \
    --include="*.js" --include="*.ts" --include="*.py" . \
    --exclude-dir=.git; then
    echo "- Observer" | tee -a "$REPORT"
else
    echo "- Observer: Not detected" | tee -a "$REPORT"
fi

if grep -R -n -E "Decorator|wrap" \
    --include="*.js" --include="*.ts" --include="*.py" . \
    --exclude-dir=.git; then
    echo "- Decorator" | tee -a "$REPORT"
else
    echo "- Decorator: Not detected" | tee -a "$REPORT"
fi

echo ""
echo "===================================="
echo "Analysis completed."
echo "Report saved to $REPORT"
echo "===================================="
