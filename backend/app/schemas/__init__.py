from pydantic import BaseModel, ConfigDict


class ORM(BaseModel):
    model_config = ConfigDict(from_attributes=True)


class PlanetOut(ORM):
    id: int
    name: str
    period_days: float | None
    epoch_btjd: float | None
    depth_percent: float | None
    radius_earth: float | None
    status: str


class ObservationOut(ORM):
    sector: int
    exptime_s: int | None


class NasaImageOut(BaseModel):
    nasa_id: str
    title: str
    description: str
    image_url: str
    details_url: str
    credit: str | None
    is_illustration: bool


class StarSummary(ORM):
    tic_id: int
    name: str
    magnitude: float | None
    planets: list[PlanetOut]


class StarDetail(ORM):
    tic_id: int
    name: str
    ra: float | None
    dec: float | None
    magnitude: float | None
    teff: float | None
    radius_sun: float | None
    planets: list[PlanetOut]
    observations: list[ObservationOut]


class GlossaryOut(ORM):
    slug: str
    term: str
    text_bebe: str
    text_aprendiz: str


class LessonStepOut(ORM):
    order: int
    content: str


class GlossaryDetail(GlossaryOut):
    steps: list[LessonStepOut]
