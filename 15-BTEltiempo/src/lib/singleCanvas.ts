export class SingleCanvas extends EventTarget {
  public elapsed = 0;
  public running = false;

  constructor(
    private drawFn: (ctx: CanvasRenderingContext2D, elapsed: number, props: any) => void,
    private props: any = {},
    private shouldComplete?: (elapsed: number) => boolean
  ) {
    super();
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.elapsed = 0;
    this.dispatchEvent(new Event('start'));
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.dispatchEvent(new Event('stop'));
  }

  update(dt: number, ctx: CanvasRenderingContext2D) {
    if (!this.running) return;

    this.elapsed += dt;
    
    this.drawFn(ctx, this.elapsed, this.props);

    if (this.shouldComplete && this.shouldComplete(this.elapsed)) {
      this.dispatchEvent(new Event('complete'));
      this.stop();
    }
  }

  updateProps(newProps: any) {
    this.props = { ...this.props, ...newProps };
  }

  destroy() {
    this.stop();
    this.dispatchEvent(new Event('destroy'));
  }
}