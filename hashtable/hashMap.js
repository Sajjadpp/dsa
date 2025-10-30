class HashMap {

    constructor(size=10){
        this.buckets = new Array(size).fill().map(()=> []);
        this.size = this.size;
        this.count = 0;
    }

    _hash(key=''){

        return key
            .split('')
            .reduce((acc, c)=> acc+c.charCodeAt(0),0)%this.size;
    }

    set(key, value){

        let index = this._hash(key);
        let bucket = this.buckets[index];

        for(let i = 0; i < bucket.length; i++){
            if(bucket[i][0] === key){
                bucket[i][1] = value;
                return;
            }
        }
        console.log('working')
        bucket.push([key,value]);
    }

    get(key){

        let index = this._hash(key);
        let bucket = this.buckets[index];

        for(let i = 0; i < bucket.length; i++){

            if(bucket[i][0] === key){
                return bucket[i][1];
            }
        }
        return undefined;
    }

    containsKey(key=''){
        return this.get(key) !== undefined;
    }

    remove(key=''){

        let index = this._hash(key);
        let bucket = this.buckets[index];

        for(let i = 0; i < bucket.length; i++){

            if(bucket[i][0] === key){
                bucket.splice(i,1);
                this.count--;
                return true;
            }
        }
        return false
        
    }
}