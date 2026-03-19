import { Point } from './Point.js';
import { Constraint } from './Constraint.js';

export class Jelly {
    constructor(x, y, radius, color) {
        this.points = [];
        this.constraints = [];
        this.color = color;
        this.radius = radius;

        // 1. Create central node
        const center = new Point(x, y);
        this.points.push(center);

        // 2. Create 12 perimeter nodes
        const segments = 12;
        for (let i = 0; i < segments; i++) {
            const angle = (i / segments) * Math.PI * 2;
            const px = x + Math.cos(angle) * radius;
            const py = y + Math.sin(angle) * radius;
            this.points.push(new Point(px, py));
        }

        // 3. Connect center to all perimeter nodes
        const stiffness = 0.5; // Controls wobbliness
        for (let i = 1; i <= segments; i++) {
            this.constraints.push(new Constraint(this.points[0], this.points[i], stiffness));
        }

        // 4. Connect perimeter nodes to each other (circular shape)
        for (let i = 1; i <= segments; i++) {
            const nextIdx = (i === segments) ? 1 : i + 1;
            this.constraints.push(new Constraint(this.points[i], this.points[nextIdx], stiffness));
        }
        
        // 5. Cross-constraints for additional stability (optional but recommended for "jelly" feel)
        for (let i = 1; i <= segments; i++) {
             const oppositeIdx = 1 + ((i - 1 + segments / 2) % segments);
             this.constraints.push(new Constraint(this.points[i], this.points[oppositeIdx], stiffness * 0.2));
        }
    }

    update(dt, gravityX, gravityY, damping, width, height) {
        // Update points
        for (const p of this.points) {
            p.update(dt, gravityX, gravityY, damping);
            p.constrain(width, height);
        }

        // Resolve constraints (multiple iterations for stability)
        for (let i = 0; i < 5; i++) {
            for (const c of this.constraints) {
                c.resolve();
            }
            // Re-constrain points after resolution to ensure they stay on screen
            for (const p of this.points) {
                p.constrain(width, height);
            }
        }
    }

    draw(ctx) {
        ctx.beginPath();
        const perimeter = this.points.slice(1);
        
        // Use bezierCurveTo for smooth shape
        // We calculate control points by taking the midpoint between neighbors
        ctx.moveTo(
            (perimeter[0].x + perimeter[perimeter.length - 1].x) / 2,
            (perimeter[0].y + perimeter[perimeter.length - 1].y) / 2
        );

        for (let i = 0; i < perimeter.length; i++) {
            const p1 = perimeter[i];
            const p2 = perimeter[(i + 1) % perimeter.length];
            const midX = (p1.x + p2.x) / 2;
            const midY = (p1.y + p2.y) / 2;
            
            ctx.quadraticCurveTo(p1.x, p1.y, midX, midY);
        }

        ctx.closePath();
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
}
