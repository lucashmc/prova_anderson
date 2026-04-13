import { Injectable } from '@nestjs/common';

@Injectable()
export class EstilosService {
     
    private estilos: Estilo[] = [];

  create(data: any) {
    this.estilos.push(data);
    return data;
  }

  findAll(nome?: string) {
    if (nome) {
      return this.estilos.filter((e) =>
        e.nome.toLowerCase().includes(nome.toLowerCase()),
      );
    }
    return this.estilos;
  }

  findOne(id: number) {
    return this.estilos.find((e) => e.estilo === id);
  }

  update(id: number, data: Partial<Estilo>) {
    const estilo = this.findOne(id);
    if (!estilo) {
      return null;
    }
    Object.assign(estilo, data);
    return estilo;
  }

  remove(id: number) {
    this.estilos = this.estilos.filter((e) => e.estilo !== id);
    return { message: 'Estilo removido com sucesso' };
  }
}
export interface Estilo {
  estilo: number;
  nome: string;
  // outros campos...
}

