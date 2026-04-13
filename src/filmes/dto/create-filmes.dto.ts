export class CreateFilmeDto {
  filme: number;
  estilo: number;
  nome: string;
  ano: string;
  duracao: string;
  foto: string;
  sinopse?: string;
  video?: string;
}