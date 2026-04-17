class Getter {
	constructor(array) {
		for (let i in array) {
			if (!array[i].readonly) {
				Object.assign(this,{
					[array[i].key]: array[i].get
				})
			} else if (!array[i].set&&array[i].readonly) {
				Object.defineProperty(this,array[i].key??"value",{
					get: _=>{
						return array[i].get
					},
				})
			} else {
				Object.defineProperty(this,array[i].key??"value",{
					get: _=>{
						return array[i].get
					},
					set: a=>{
						return array[i].set(a)
					},
				})
			}
		}
		return this
	}
}
