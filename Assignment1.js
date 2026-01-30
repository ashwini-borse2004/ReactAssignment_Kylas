

	------------------REACT ASSIGNMENT ------------------------------

	const players = [
	  { name: 'Virat', runs: 12000, team: 'India', role: 'Batsman', active: true },
	  { name: 'Rohit', runs: 11000, team: 'India', role: 'Batsman', active: true },
	  { name: 'Dhoni', runs: 10500, team: 'India', role: 'WicketKeeper', active: false },
	  { name: 'Smith', runs: 9000, team: 'Australia', role: 'Batsman', active: true },
	  { name: 'Starc', runs: 2000, team: 'Australia', role: 'Bowler', active: true }
	];
	 
     //   Q1. Get an array of player names only 
        
	  let res1 = players.map(player=>player.name);
	  console.log(res1);
	  
	 // OUTPUT =>  [ 'Virat', 'Rohit', 'Dhoni', 'Smith', 'Starc' ]
	  
	//Q2. Get players who have scored more than 10,000 runs
	
	   let res2 = players.filter(player=>player.runs > 10000);
           console.log(res2);
         
    /* OUTPUT=> [{
			    name: 'Virat',
			    runs: 12000,
			    team: 'India',
			    role: 'Batsman',
			    active: true
			  },
			  {
			    name: 'Rohit',
			    runs: 11000,
			    team: 'India',
			    role: 'Batsman',
			    active: true
			  },
			  {
			    name: 'Dhoni',
			    runs: 10500,
			    team: 'India',
			    role: 'WicketKeeper',
			    active: false
			  }
			]*/
			
	//Q3. Get all active players
	     let activePlayers = players.filter(player=>player.active == true);
              console.log(activePlayers);
             
   /*RESULT => [ {
		    name: 'Virat',
		    runs: 12000,
		    team: 'India',
		    role: 'Batsman',
		    active: true
		  },
		  {
		    name: 'Rohit',
		    runs: 11000,
		    team: 'India',
		    role: 'Batsman',
		    active: true
		  },
		  {
		    name: 'Smith',
		    runs: 9000,
		    team: 'Australia',
		    role: 'Batsman',
		    active: true
		  },
		  {
		    name: 'Starc',
		    runs: 2000,
		    team: 'Australia',
		    role: 'Bowler',
		    active: true
		  }
		]*/

	
       //  Q4. Get names of players belonging to India
             let indianPlayers = players.filter(player=>player.team == "India");
             console.log(indianPlayers);
             
    /*RESULT =>[{
			    name: 'Virat',
			    runs: 12000,
			    team: 'India',
			    role: 'Batsman',
			    active: true
			  },
			  {
			    name: 'Rohit',
			    runs: 11000,
			    team: 'India',
			    role: 'Batsman',
			    active: true
			  },
			  {
			    name: 'Dhoni',
			    runs: 10500,
			    team: 'India',
			    role: 'WicketKeeper',
			    active: false
			  }
			]*/

//	Q5. Get total runs scored by all players
             let totalRuns = players.reduce((total,player)=>total+player.runs,0);
             console.log("Total runs scored = "+totalRuns);
             
           //  RESULT=> Total runs scored = 44500
             
       // Q6. Check if any bowler has scored more than 5000 runs
           console.log(players.some(player=>player.role == 'Bowler' && player.runs > 5000));
           
         //  RESULT=> false
	 
 
 ------------------------------------------------------------------------------------------------------
 
		   const fruits = [
		  { name: 'Apple', price: 100, color: 'Red', stock: 10 },
		  { name: 'Banana', price: 40, color: 'Yellow', stock: 0 },
		  { name: 'Orange', price: 60, color: 'Orange', stock: 15 },
		  { name: 'Grapes', price: 90, color: 'Green', stock: 8 }
		];
		
//	Q1. Get array of fruit names
              let fruitsName = fruits.map(fruits=>fruits.name);
              console.log(fruitsName);
              
  //RESULT => [ 'Apple', 'Banana', 'Orange', 'Grapes' ]
 
 
 
 
     //   Q2. Get fruits that are in stock
             let fruitsInStock = fruits.filter(fruits=>fruits.stock > 0);
             console.log(fruitsInStock);
             
          /*   RESULT => [
			  { name: 'Apple', price: 100, color: 'Red', stock: 10 },
			  { name: 'Orange', price: 60, color: 'Orange', stock: 15 },
			  { name: 'Grapes', price: 90, color: 'Green', stock: 8 }
			]
			
	Q3. Get fruits costing less than 80*/
              let fruitsArr = fruits.filter(fruits=>fruits.price < 80)
              console.log(fruitsArr);
              
             /* RESULT => [
			  { name: 'Banana', price: 40, color: 'Yellow', stock: 0 },
			  { name: 'Orange', price: 60, color: 'Orange', stock: 15 }
			]
			
      Q4. Increase price of all fruits by 10% */
          let fruitsArr = fruits.map(fruit => {
	  fruit.price = fruit.price + fruit.price * 0.10;
	  return fruit;
	  });

	  console.log(fruitsArr);
	  
	  //..USING FOREACH
	      fruitsArr.forEach(fruit => {
		  console.log(fruit);
		});
	  
	 /* RESULT=> [
		  { name: 'Apple', price: 110, color: 'Red', stock: 10 },
		  { name: 'Banana', price: 44, color: 'Yellow', stock: 0 },
		  { name: 'Orange', price: 66, color: 'Orange', stock: 15 },
		  { name: 'Grapes', price: 99, color: 'Green', stock: 8 }
		]*/

