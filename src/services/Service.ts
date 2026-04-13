import axios from "axios";

//Puxando a URL base da API com Axios
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
}) 

//Função de listar
export const listar = async(url: string, setDados: Function) => {
    const resposta = await api.get(url)
    setDados(resposta.data)
  }

//Função cadastrar
  export const cadastrar = async(url: string, dados: Object, setDados: Function) => {
    const resposta = await api.post(url, dados)
    setDados(resposta.data)
  }
  
  // Função atualizar
  export const atualizar = async(url: string, dados: Object, setDados: Function) => {
    const resposta = await api.put(url, dados)
    setDados(resposta.data)
  }

  //Função deletar
  export const deletar = async(url: string) => {
    await api.delete(url)
  }