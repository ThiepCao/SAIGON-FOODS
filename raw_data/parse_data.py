import csv
import json

input_file = 'food_data.csv'
output_file = 'food_locations.json'

data = []

with open(input_file, mode='r', encoding='utf-8') as f:
    # Read all lines
    lines = f.readlines()

    # Create a CSV reader
    reader = csv.reader(lines)
    
    # Iterate through rows
    for i, row in enumerate(reader):
        # Skip row 0 (Form link) and row 1 (Header)
        # Actually checking the content might be safer, but fixed indices work for this specific file structure
        if i < 2:
            continue
        
        # Ensure row has enough columns (at least 2)
        if len(row) < 2:
            continue
            
        # Mapping based on user input and inspection
        # Col 0: Catalog/Category
        # Col 1: Shop Name
        # Col 2: District
        # Col 3: Address
        # Col 4: Time
        # Col 5: Price
        # Col 6: Review (Optional)
        
        # Clean up data
        category = row[0].strip() if len(row) > 0 else ""
        name = row[1].strip() if len(row) > 1 else ""
        district = row[2].strip() if len(row) > 2 else ""
        address = row[3].strip() if len(row) > 3 else ""
        time = row[4].strip() if len(row) > 4 else ""
        price = row[5].strip() if len(row) > 5 else ""
        review = row[6].strip() if len(row) > 6 else ""

        # Skip empty rows (where category and name are empty)
        if not category and not name:
            continue

        item = {
            "category": category,
            "name": name,
            "district": district,
            "address": address,
            "time": time,
            "price": price,
            "review": review
        }
        
        data.append(item)

# Write to JSON
with open(output_file, 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Successfully processed {len(data)} items.")
# Print first 5 items to verify
for item in data[:5]:
    print(item)
