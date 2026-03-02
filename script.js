 function calculateAge(){

        let input = document.getElementById('birthdate').value;
        let result = document.getElementById('result');
        let errorMessage = document.getElementById('error-message');
        let today = new Date();
        let birthDate = new Date(input);

        // validation 
        if(!input){
            errorMessage.textContent = "Please enter your birthdate.";
            result.textContent = "";
            return;
        }
        // future date validation
        if(birthDate > today){
            errorMessage.textContent = "Birthdate cannot be in the future.";
            result.textContent = "";
            return;
        }

        let year = Math.abs(today.getFullYear() - birthDate.getFullYear());
        let month =Math.abs(today.getMonth() - birthDate.getMonth());   
        let day = Math.abs(today.getDate() - birthDate.getDate());

       result.innerHTML = `
  Your age is 
  <span style="color: green;">${year}</span> years, 
  <span style="color: green;">${month}</span> months, and 
  <span style="color: green;">${day}</span> days.
`;

    }