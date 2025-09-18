    let calculation =localStorage.getItem('calculation') || '';
        const resultElement=document.querySelector('.js-result-p');


        function updateCalculation(value) {
            calculation += value;
            resultElement.innerHTML=calculation;
            saveLocalStorage();
        }

        function saveLocalStorage(){
            return localStorage.setItem('calculation',calculation);
        }
