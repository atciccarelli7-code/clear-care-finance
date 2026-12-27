"""Reproduce the dated CAF Research home-health ZIP pilot (standard library only).
Download the two October 21, 2026 files from the CMS archive before running.
Example: python scripts/research/nc-home-health-oct-2026.py /path/to/cms/files
"""
import argparse
import collections
import csv
import hashlib
import statistics
from pathlib import Path

FILES = {
    "HH_Provider_Oct2026.csv": "7adf3e17961949bbd64ef243545aa387224d9837e8c5601476f5b11946e76d22",
    "HH_Zip_Oct2026.csv": "2cffedfa197d19df8f01c66fba5dcd3bd602d1fdd3ba1b5410a3e4c0dd5acf6f",
}
PREFIXES = ("282", "287", "288", "289")
CCN = "CMS Certification Number (CCN)"
RELEASE = "2026-10-21"

def load(directory, name):
    path = directory / name
    assert hashlib.sha256(path.read_bytes()).hexdigest() == FILES[name], f"Unexpected CMS version: {name}"
    with path.open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.DictReader(stream))

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("data_dir", type=Path)
    parser.add_argument("--output", type=Path, default=Path(__file__).resolve().parents[2] / "public/research/nc-home-health-oct-2026/zip-counts.csv")
    args = parser.parse_args()
    providers = load(args.data_dir, "HH_Provider_Oct2026.csv")
    service_zips = load(args.data_dir, "HH_Zip_Oct2026.csv")
    registry = {row[CCN].strip(): row for row in providers}
    assert len(registry) == len(providers) == 12409
    assert len(service_zips) == 581387
    by_zip = collections.defaultdict(set)
    for row in service_zips:
        z = row["ZIP Code"].strip()
        if len(z) != 5 or not z.isdigit() or z[:3] not in PREFIXES:
            continue
        c = row[CCN].strip()
        assert c in registry, f"Unmatched provider identifier for {z}"
        by_zip[z].add(c)
    assert len(by_zip) == 119 and sum(map(len, by_zip.values())) == 648
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with args.output.open("w", encoding="utf-8", newline="") as stream:
        writer = csv.writer(stream, lineterminator="\n")
        writer.writerow(["service_zip", "historically_serving_cms_certified_agency_count", "cms_release_date"])
        writer.writerows((z, len(by_zip[z]), RELEASE) for z in sorted(by_zip))
    for prefix in PREFIXES:
        values = [len(ids) for z, ids in by_zip.items() if z.startswith(prefix)]
        print(prefix, len(values), statistics.median(values), min(values), max(values))

if __name__ == "__main__":
    main()
