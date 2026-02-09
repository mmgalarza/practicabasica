import { SingleCanvas } from './singleCanvas';

export type AnimationType = 'sol' | 'luna' | 'thunder' | 'birds' | 'bats' | 'comet';

export class CanvasAnimator extends EventTarget {
  private ctx: CanvasRenderingContext2D;
  private animations = new Map<string, SingleCanvas>();
  private lastTime = 0;
  private rafId: number | null = null;

  constructor(private canvas: HTMLCanvasElement) {
    super();
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D no disponible');
    this.ctx = ctx;
    this._startMasterLoop();
  }

  private _startMasterLoop() {
    const loop = (time: number) => {
      const dt = this.lastTime === 0 ? 0 : time - this.lastTime;
      this.lastTime = time;

      this._handleResize();

      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      this.animations.forEach((anim) => {
        if (anim.running) {
          this.ctx.save(); 
          anim.update(dt, this.ctx);
          this.ctx.restore();
        }
      });

      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  private _handleResize() {
    const parent = this.canvas.parentElement;
    if (parent) {
      const { clientWidth: nw, clientHeight: nh } = parent;
      if (this.canvas.width !== nw || this.canvas.height !== nh) {
        this.canvas.width = nw;
        this.canvas.height = nh;
      }
    }
  }

  async create(type: AnimationType, props: any = {}, duration: number | false = false) {
    try {
      this.clear();
      const module = await import(`./drawings/${type}.ts`);
      const drawFn = module.draw;

      const shouldComplete = (elapsed: number) => 
        duration !== false && duration > 0 && elapsed >= duration;

      const anim = new SingleCanvas(drawFn, props, shouldComplete);

      anim.addEventListener('complete', () => {
        this.dispatchEvent(new CustomEvent('animation:complete', { detail: type }));
        this.remove(type); 
      });

      if (this.animations.has(type)) this.remove(type);
      
      this.animations.set(type, anim);
      anim.start();

    } catch (error) {
      console.error(`Error al cargar la animación "${type}":`, error);
    }
  }

  remove(type: string) {
    const anim = this.animations.get(type);
    if (anim) {
      anim.destroy();
      this.animations.delete(type);
    }
  }

  clear() {
    this.animations.forEach((_, type) => this.remove(type));
  }
}