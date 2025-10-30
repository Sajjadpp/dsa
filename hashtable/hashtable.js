class SimpleHashSet {
    constructor(size = 10) {
        this.buckets = new Array(size).fill().map(() => []);
        this.size = size;
        this.count = 0;
    }

    _hash(val = '') {
        return val
            .split('')
            .reduce((acc, c) => acc + c.charCodeAt(0), 0) % this.size;
    }

    add(value = "") {
        let index = this._hash(value);
        let bucket = this.buckets[index];

        if (!bucket.includes(value)) {
            bucket.push(value);
            this.count++;

            // Optional: auto-resize if load factor too high
            if (this.count / this.size > 0.75) {
                this.resize(this.size * 2);
            }
        }
    }

    contains(value = '') {
        let index = this._hash(value);
        let bucket = this.buckets[index];
        return bucket.includes(value);
    }

    remove(value = "") {
        let index = this._hash(value);
        let bucket = this.buckets[index];

        if (!bucket.includes(value)) return false;

        let valueIndex = bucket.indexOf(value);
        bucket.splice(valueIndex, 1);
        this.count--;
        return value;
    }

    resize(newSize = this.size * 2) {
        let oldBuckets = this.buckets;
        this.size = newSize;
        this.buckets = new Array(newSize).fill().map(() => []); // ✅ fixed
        this.count = 0;

        for (let bucket of oldBuckets) {
            for (let value of bucket) {
                this.add(value);
            }
        }
    }

    print() {
        console.log('bucket starts..',this.buckets);
    }
}


let hash_set = new SimpleHashSet(8);

hash_set.add('sajjad');
hash_set.add('Hizan');
hash_set.add('muhammed');
hash_set.add('hizan');
hash_set.add('hizan'); // duplicate ignored
hash_set.print();



