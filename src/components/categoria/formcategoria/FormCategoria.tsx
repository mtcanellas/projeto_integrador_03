import { useEffect, useState, type ChangeEvent, type SyntheticEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import type Categoria from "../../../models/Categoria";
import { atualizar, cadastrar, listar } from "../../../services/Service";

function FormCategoria() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  
  const [categoria, setCategoria] = useState<Categoria>({
    nome: '', 
  } as Categoria);

  async function buscarPorId(id: string) {
    try {
      await listar(`/categorias/${id}`, setCategoria);
    } catch (error: any) {
      alert('Categoria não encontrada!');
      console.error(error);
      retornar();
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value
    });
  }

  async function gerarNovaCategoria(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);

    if (id !== undefined) {
      // ATUALIZAR (PUT)
      try {
        await atualizar(`/categorias`, categoria, setCategoria);
        alert('Categoria atualizada com sucesso!');
      } catch (error: any) {
        alert('Erro ao atualizar a Categoria');
        console.error(error);
      }
    } else {
      // CADASTRAR (POST)
      try {
        
        const { id, ...categoriaSemId } = categoria;
        
        await cadastrar(`/categorias`, categoriaSemId, setCategoria);
        alert('Categoria cadastrada com sucesso!');
      } catch (error: any) {
        alert('Erro ao cadastrar a Categoria');
        console.error(error);
      }
    }

    setIsLoading(false);
    retornar();
  }

  function retornar() {
    navigate("/categorias");
  }

  return (
    <div className="container flex flex-col items-center justify-center px-2 pt-4 mx-auto">
      <h1 className="my-8 text-3xl text-center md:text-4xl font-bold text-indigo-600">
        {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
      </h1>

      <form 
        className="flex flex-col w-full max-w-md gap-4 px-2 md:max-w-1/2"
        onSubmit={gerarNovaCategoria}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="font-semibold text-indigo-600">Descrição da Categoria</label>
          <input
            type="text"
            placeholder="Ex: Medicamentos"
            id="nome"      
            name="nome"    
            className="p-2 text-base bg-white border-2 rounded border-indigo-700 text-indigo-900 md:text-lg focus:border-indigo-500 outline-none"
            required
            value={categoria.nome || ''} 
            onChange={atualizarEstado}
          />
        </div>

        <button
          disabled={isLoading}
          className="flex justify-center w-full py-2 mx-auto text-base rounded font-bold text-slate-100 bg-indigo-600 hover:bg-indigo-800 disabled:bg-slate-300 md:w-1/2 md:text-lg transition-all shadow-md"
          type="submit"
        >
          {isLoading ? (
            <ClipLoader color="#ffffff" size={24} />
          ) : (
            <span>{id === undefined ? 'Cadastrar' : 'Atualizar'}</span>
          )}
        </button>
      </form>
    </div>
  );
}

export default FormCategoria;