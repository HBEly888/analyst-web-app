
import csv
import sys
import json
import os

def is_float(value):
    try:
        float(value)
        return True
    except ValueError:
        return False

def fix_csv(input_path, output_path):
    errors = []
    fixes = []

    with open(input_path, "r", newline="", encoding="utf-8") as infile:
        reader = csv.DictReader(infile)
        fieldnames = reader.fieldnames
        rows = list(reader)

    corrected_rows = []
    for i, row in enumerate(rows):
        row_number = i + 2  # account for header + 1-based row numbers
        corrected_row = row.copy()

        # Example rule: 'Price' field must be numeric
        if "Price" in row:
            if not is_float(row["Price"]):
                errors.append(f"Row {row_number}: Invalid Price '{row['Price']}'")
                corrected_row["Price"] = "0.00"
                fixes.append(f"Row {row_number}: Price corrected to 0.00")

        # Example rule: 'Item Name' must not be empty
        if "Item Name" in row:
            if row["Item Name"].strip() == "":
                errors.append(f"Row {row_number}: Missing Item Name")
                corrected_row["Item Name"] = "UNKNOWN"
                fixes.append(f"Row {row_number}: Item Name set to UNKNOWN")

        corrected_rows.append(corrected_row)

    with open(output_path, "w", newline="", encoding="utf-8") as outfile:
        writer = csv.DictWriter(outfile, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(corrected_rows)

    log = {
        "errors": errors,
        "fixes": fixes,
        "summary": {
            "total_errors": len(errors),
            "total_fixes": len(fixes),
            "total_rows": len(rows),
        }
    }

    print(json.dumps(log))

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print(json.dumps({"error": "Expected 2 arguments: input_path output_path"}))
        sys.exit(1)

    fix_csv(sys.argv[1], sys.argv[2])
