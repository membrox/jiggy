export class Constraint {
    constructor(p1, p2, stiffness) {
        this.p1 = p1;
        this.p2 = p2;
        this.stiffness = stiffness;
        this.length = Math.hypot(p1.x - p2.x, p1.y - p2.y);
    }

    resolve() {
        const dx = this.p2.x - this.p1.x;
        const dy = this.p2.y - this.p1.y;
        const distance = Math.hypot(dx, dy);
        const difference = (this.length - distance) / distance;
        
        const offsetX = dx * difference * (this.stiffness * 0.5);
        const offsetY = dy * difference * (this.stiffness * 0.5);

        this.p1.x -= offsetX;
        this.p1.y -= offsetY;
        this.p2.x += offsetX;
        this.p2.y += offsetY;
    }
}
