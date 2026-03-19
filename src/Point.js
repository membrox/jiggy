export class Point {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.oldX = x;
        this.oldY = y;
    }

    update(dt, gravityX, gravityY, damping) {
        const velX = (this.x - this.oldX) * damping;
        const velY = (this.y - this.oldY) * damping;

        this.oldX = this.x;
        this.oldY = this.y;

        this.x += velX + gravityX * dt * dt;
        this.y += velY + gravityY * dt * dt;
    }

    constrain(width, height) {
        const velX = (this.x - this.oldX);
        const velY = (this.y - this.oldY);

        if (this.x > width) {
            this.x = width;
            this.oldX = this.x + velX;
        } else if (this.x < 0) {
            this.x = 0;
            this.oldX = this.x + velX;
        }

        if (this.y > height) {
            this.y = height;
            this.oldY = this.y + velY;
        } else if (this.y < 0) {
            this.y = 0;
            this.oldY = this.y + velY;
        }
    }
}
