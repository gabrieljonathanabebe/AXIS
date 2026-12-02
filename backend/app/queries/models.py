from datetime import date
from enum import StrEnum
from typing import Annotated, Any, Literal

from pydantic import BaseModel, Field, WithJsonSchema

from app.datasets.models import TimeGrain, ValueCount


# ===== AGGREGATION ===========================================================
class GroupAggregation(StrEnum):
    """How the values of one chart group are combined."""

    SUM = "sum"
    MEAN = "mean"
    MEDIAN = "median"
    MIN = "min"
    MAX = "max"
    COUNT = "count"


# ===== SORT ==================================================================
class SortDirection(StrEnum):
    """Direction of a sort: ascending or descending."""

    ASC = "asc"
    DESC = "desc"


# ===== FILTERS ===============================================================
class ValuesFilter(BaseModel):
    """Keep rows whose field, as text, is one of the values."""

    kind: Literal["values"]
    field: str
    values: list[str]


class RangeFilter(BaseModel):
    """Keep rows whose numeric field lies in the range; None is open."""

    kind: Literal["range"]
    field: str
    min: float | None
    max: float | None


class DateRangeFilter(BaseModel):
    """Keep rows whose date lies in the range, bounds included; None is open."""

    kind: Literal["date_range"]
    field: str
    start: date | None
    end: date | None


QueryFilter = ValuesFilter | RangeFilter | DateRangeFilter


# ===== CHART QUERY ===========================================================
class ChartSort(BaseModel):
    """Order of the categories: by their total value or by their name."""

    by: Literal["value", "category"]
    direction: SortDirection


class ChartLimit(BaseModel):
    """Keep the categories with the largest or smallest total value."""

    kind: Literal["top", "bottom"]
    count: int = Field(ge=1)


class ChartQueryRequest(BaseModel):
    """Encoding, aggregations, filters and order of an aggregated chart."""

    x: str
    y: str
    series: str | None = None
    color: str | None = None
    color_aggregation: GroupAggregation | None = None
    aggregation: GroupAggregation
    filters: list[QueryFilter] = []
    time_grain: TimeGrain | None = None
    sort: ChartSort | None = None
    limit: ChartLimit | None = None
    categories: list[str | None] | None = None


class ChartQueryPoint(BaseModel):
    """One aggregated group; X and series are sent as text."""

    x: str | None
    series: str | None
    value: float | None
    color_value: float | None


class ChartQueryResult(BaseModel):
    """All groups of an aggregated chart."""

    points: list[ChartQueryPoint]


# ===== ROWS ==================================================================
# A row as the dataset holds it. Dates leave as ISO text, so the schema names
# only the JSON types; values are not validated again.
DataRow = Annotated[
    dict[str, Any],
    WithJsonSchema(
        {
            "type": "object",
            "additionalProperties": {
                "anyOf": [
                    {"type": "string"},
                    {"type": "number"},
                    {"type": "boolean"},
                    {"type": "null"},
                ]
            },
        }
    ),
]


# ===== POINTS QUERY ==========================================================
class PointsQueryRequest(BaseModel):
    """Fields a scatter chart encodes."""

    fields: list[str]


class PointsQueryResult(BaseModel):
    """Single rows for a scatter chart and the dataset row count."""

    rows: list[DataRow]
    total_count: int


# ===== CARD QUERY ============================================================
class CardQueryRequest(BaseModel):
    """Field, aggregation and filters of a card; no field counts rows."""

    field: str | None = None
    aggregation: GroupAggregation
    filters: list[QueryFilter] = []


class CardQueryResult(BaseModel):
    """Aggregated value of a card; None if no row has a value."""

    value: float | None


# ===== TABLE QUERY ===========================================================
class TableSort(BaseModel):
    """Sort field and direction of the table."""

    direction: SortDirection
    field: str


class TableQueryRequest(BaseModel):
    """Filters, sort and page of the table."""

    filters: list[QueryFilter] = []
    limit: int = 100
    offset: int = 0
    sort: TableSort | None = None


class TableQueryResult(BaseModel):
    """One page of table rows and the row count after filtering."""

    offset: int
    rows: list[DataRow]
    total_count: int


# ===== FIELD VALUES ==========================================================
class FieldValues(BaseModel):
    """Most frequent values of a field for the table's values filter."""

    field: str
    total_count: int
    values: list[ValueCount]
