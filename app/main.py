from fastapi import FastAPI
from fastapi.responses import HTMLResponse
from schemas.animal_schema import AnimalCreate, AnimalResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi import HTTPException

app = FastAPI(
    title="API Adoção de Animais",
    version="1.0.0",
    description="API REST para gerenciamento de animais disponíveis para adoção."
)

app.add_middleware(
CORSMiddleware,
allow_origins=["*"],
allow_credentials=True,
allow_methods=["*"],
allow_headers=["*"],
)

animais: dict[int, AnimalResponse] = {}
proximo_id = 1

@app.post("/animais")
def inserir_animal(animal: AnimalCreate):
    global proximo_id
    
    novo_animal = AnimalResponse(
        id=proximo_id,
        nome=animal.nome,
        especie=animal.especie,
        raca=animal.raca,
        idade=animal.idade,
        porte=animal.porte,
        telefone=animal.telefone,
        imagem=animal.imagem,
        status="Disponível"
    )

    animais[proximo_id] = novo_animal
    proximo_id += 1

    return novo_animal

@app.get("/animais")
def listar_animais():
    return list(animais.values())

@app.get("/animais/{animal_id}")
def buscar_animal(animal_id: int):
    animal = animais.get(animal_id)

    if animal is None:
        raise HTTPException(
            status_code=404,
            detail="Animal não encontrado."
        )
    return animal

@app.put("/animais/{animal_id}")
def alterar_animal(animal_id: int, dados: AnimalCreate):
    animal = animais.get(animal_id)

    if animal is None:
        raise HTTPException(
            status_code=404,
            detail="Animal não encontrado."
        )
    
    animal_atualizado = AnimalResponse(
        id=animal_id,
        nome=dados.nome,
        especie=dados.especie,
        raca=dados.raca,
        idade=dados.idade,
        porte=dados.porte,
        telefone=dados.telefone,
        imagem=dados.imagem,
        status=animal.status
    )

    animais[animal_id] = animal_atualizado
    return animal_atualizado

@app.delete("/animais/{animal_id}")
def remover_animal(animal_id: int):
    if animal_id not in animais:
        raise HTTPException(
            status_code=404,
            detail="Animal não encontrado."
        )
    
    del animais[animal_id]

    return {"mensagem": "Animal removido com sucesso."}

@app.get("/")
def inicio():
    return {
        "mensagem": "API de Adoção de Animais em execução."
    }