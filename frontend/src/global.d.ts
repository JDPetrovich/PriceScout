export { };

declare global {
    interface Window {
        api: {
            a: () => Promise<RespostaIpc>
        };
    }
}

export interface RespostaIpc<T = any> {
    sucesso: boolean;
    mensagem: string;
    dados: T[];
}