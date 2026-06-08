export function FibonacciRange(limit) {
    this.limit = limit;

    this[Symbol.iterator] = function () {
        return {
            count: 0,
            limit: this.limit,
            current: 0,
            nextValue: 1,

            next: function () {
                if (this.count < this.limit) {
                    const valueToReturn = this.current;
                    const nextFib = this.current + this.nextValue;
                    this.current = this.nextValue;
                    this.nextValue = nextFib;
                    this.count++;
                    return {
                        done: false,
                        value: valueToReturn
                    };
                } else {
                    return {
                        done: true
                    };
                }
            }
        };
    };
}