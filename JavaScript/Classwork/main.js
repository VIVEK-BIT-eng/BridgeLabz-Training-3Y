// class student {//encapsulated class
//     #studentId = 101;
//     #studentName = "Sahil";

//     getDisplay() {
//         this.#studentId = 102;
//         console.log("StudentId :- " + this.#studentId);
//     }
// }

// class Bank{
//     #balance=5000;


//     //deposit
//     deposit(amount){
//         if(amount>0){
//             this.#balance+=amount;
//             console.log("Balance is :-"+this.#balance);
//         }
//     }


//     //withdraw
//    withdraw(amount){
//     if(amount>0 && amount<=this.#balance){
//     this.#balance-=amount;
//       console.log("Balance is:-"+this.#balance);
//     }else{
//         console.log("Insufficient Balance");
//     }
    
//    }

//     //getBalance
//     getBalance(){
//         return this.#balance;
//     }
// }

// const bank=new Bank();

// let choice;
// do{
//     choice=Number(prompt(
//       "1. Bank Deposit\n"+
//       "2. Bank Withdraw\n"+
//       "3. Get Balance\n"+
//       "4. Exit\n"+
//       "Enter your choice:"
//     ));


// switch(choice){
//     case 1:{let 
//     amount=Number(prompt("Enter DEposit amount:-"));

//     bank.deposit(amount);
//     break;
//     }  

//     case 2:{let 
//     amount=Number(prompt("Enter Withdraw amount:-"));
//     bank.withdraw(amount);
//     break;
//     } 

//     case 3:console.log("Balance is:-"+bank.getBalance());
//     break;
    
//     case 4:console.log("Exit");
//     break;
    
// }
// }
// while(choice!=4)

class Node {
    Object data;
    Node next;

    Node(Object data) {
        this.data = data;
        this.next = null;
    }
}

class Stack {
    Node top = null;

    // Push
    public void push(Object data) {
        Node n = new Node(data);
        n.next = top;
        top = n;
    }

    // Pop
    public void pop() {
        if (top == null) {
            System.out.println("Stack is empty");
            return;
        }

        System.out.println("Item popped: " + top.data);
        top = top.next;
    }

    // Peek
    public Object peek() {
        if (top == null) {
            return null;
        }
        return top.data;
    }
}


// Encapsulation is a core concept in object-oriented programming (OOP) that bundles data (attributes) and
// the methods (functions) that operate on that data into a single unit, such as a class
// encapsulation is used to secure variables

class Student{   //Encapsulated class

    #StudentId=101;
    #StudentName="Ash";

    getDisplay()
    {
        this.#StudentId=102;
        console.log("StudentId :- "+ this.#StudentId);
    }
}

]]6