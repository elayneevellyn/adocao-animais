from pydantic import BaseModel, Field, ConfigDict


class AnimalCreate(BaseModel):
    nome: str = Field(min_length=1)
    especie: str = Field(min_length=1)
    raca: str = Field(min_length=1)
    idade: int = Field(ge=0)
    porte: str = Field(min_length=1)
    telefone: str = Field(min_length=1)
    imagem: str = Field(min_length=1)


class AnimalResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    nome: str
    especie: str
    raca: str
    idade: int
    porte: str
    telefone: str
    imagem: str
    status: str
