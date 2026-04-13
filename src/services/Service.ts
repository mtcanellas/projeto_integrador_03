import axios from "axios";

//Puxando a URL base da API com Axios
const api = axios.create({
  baseURL: "https://farmacia-nest-t0o5.onrender.com/"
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