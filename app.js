//console.log('hello, vue')
const app = Vue.createApp({
    //data, fucntions
    //template: '<h2> I am a template </h2>'//only works for one line
    data() {
        return{
            title: 'The Final Empire',
            author: 'Brandon Sanderson',
            age: 45
        }
    },
    method:{
        changeTitle(){
            console.log('you clicked me')
        }
    }
})
app.mount('#app')//anything inside this can be controlled by vue app