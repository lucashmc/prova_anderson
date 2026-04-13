import { Injectable } from '@nestjs/common';

export interface Filme {
  filme: number;
  nome: string;
  // outros campos opcionais podem ser adicionados aqui
}

@Injectable()
export class FilmesService {
  private filmes: Filme[] = [];

  create(data: Filme) {
    this.filmes.push(data);
    return data;
  }

  findAll(nome?: string) {
    if (nome) {
      return this.filmes.filter((f) =>
        f.nome.toLowerCase().includes(nome.toLowerCase()),
      );
    }
    return this.filmes;
  }

  findOne(id: number) {
    return this.filmes.find((f) => f.filme === id);
  }

  update(id: number, data: Partial<Filme>) {
    const filme = this.findOne(id);
    if (!filme) {
      return null;
    }
    Object.assign(filme, data);
    return filme;
  }

  remove(id: number) {
    this.filmes = this.filmes.filter((f) => f.filme !== id);
    return { message: 'Filme removido com sucesso' };
  }
}