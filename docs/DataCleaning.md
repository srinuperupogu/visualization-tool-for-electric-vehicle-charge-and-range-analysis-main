# Data Cleaning

The EV datasets were reviewed and cleaned with the following steps:

- Duplicate removal: identical charging station rows and repeated EV entries were checked to avoid duplicate results.
- Missing value handling: string values such as `N/A` were normalized, and missing price or range values were flagged for further analysis.
- Null value replacement: missing data fields were replaced with descriptive placeholders or numerical defaults where appropriate.
- Datatype conversion: numeric columns were cleaned to remove currency and unit symbols before casting to numeric types.
- Column standardization: column names were normalized to be consistent across datasets, including `Range_Km`, `Efficiency_WhKm`, and `PriceEuro`.
- Data validation: each dataset was verified for valid numeric ranges, expected drivetrain values, and geographic coordinates.
- Feature engineering: range-per-price, charging speed buckets, and regional EV segment categories were prepared for analytics.
