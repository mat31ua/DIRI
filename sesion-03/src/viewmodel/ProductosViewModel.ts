// VIEWMODEL: guarda el estado de la pantalla de productos y la lógica (filtrar, seleccionar, buscar).
// No usa nada de React: la vista se entera de los cambios suscribiéndose (subscribe / notifyChange).
import { fetchProductosFromAPI } from '../model/productosModel';
import type { Producto } from '../model/productosModel';

export class ProductosViewModel {
  private productos: Record<number, Producto> = {};
  private seleccionado: Producto | null = null;
  private filtro = '';
  private noEncontrado = false;
  private subscribers: Array<() => void> = [];

  constructor() {
    // Carga inicial de los productos desde el modelo
    this.loadProductos();
  }

  private async loadProductos() {
    this.productos = await fetchProductosFromAPI();
    this.notifyChange();
  }

  // Requisito 2b: si llega una categoría, solo se devuelven los de esa categoría; si no, todos.
  // Requisito opcional: además se filtran por el texto del filtro (contenido del nombre).
  public getProductos(categoria?: string): Producto[] {
    let lista = Object.values(this.productos);
    if (categoria) {
      lista = lista.filter((p) => p.categoria === categoria);
    }
    const texto = this.filtro.trim().toLowerCase();
    if (texto) {
      lista = lista.filter((p) => p.nombre.toLowerCase().includes(texto));
    }
    return lista;
  }

  public getSeleccionado(): Producto | null {
    return this.seleccionado;
  }

  public getFiltro(): string {
    return this.filtro;
  }

  public isNoEncontrado(): boolean {
    return this.noEncontrado;
  }

  // Requisito 6: al seleccionar un item se guarda como seleccionado (la vista lo muestra en un cuadro)
  public seleccionar(id: number): void {
    this.seleccionado = this.productos[id] ?? null;
    this.notifyChange();
  }

  // Requisito 7: busca por id o por nombre entre los productos de la categoría actual.
  // 7a: si lo encuentra, lo selecciona. 7b: si no, activa el aviso de "no encontrado" (diálogo modal).
  public buscar(texto: string, categoria?: string): void {
    const t = texto.trim().toLowerCase();
    if (!t) return;

    const encontrado = Object.values(this.productos)
      .filter((p) => !categoria || p.categoria === categoria)
      .find((p) => String(p.id) === t || p.nombre.toLowerCase().includes(t));

    if (encontrado) {
      this.seleccionado = encontrado;
      this.noEncontrado = false;
    } else {
      this.noEncontrado = true;
    }
    this.notifyChange();
  }

  public cerrarAviso(): void {
    this.noEncontrado = false;
    this.notifyChange();
  }

  public setFiltro(texto: string): void {
    this.filtro = texto;
    this.notifyChange();
  }

  // Suscripción a cambios: devuelve una función para desuscribirse
  public subscribe(callback: () => void): () => void {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter((sub) => sub !== callback);
    };
  }

  private notifyChange() {
    this.subscribers.forEach((cb) => cb());
  }
}
