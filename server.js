/** Labb 3 - Startkod **/

/* ********************************************************* */
/* *** Uppsättning av variabler och hjälpfunktioner. *** */

/* Läs, men förändra inte nedanstående funktioner.
 * Uppgifter kan bero på dem och du behöver veta vad uppgifterna refererar till.
 * Ändra inget i koden förrän du ser texten "Uppsättning färdig" i kommentarerna.
 */

const PORT = process.env.PORT || 3000;

// Hjälpare för id-generering (använd den i Uppgift 3)
function nextId() {
    const n = tasks.length + 1;
    return String(n).padStart(3, '0');
}

// Fördefinierad array som simulerar lagring av uppgifter
const tasks = []; // ändra inte namnet på denna variabel

/* *** Uppsättning färdig *** */

/* ********************************************************* */
/* *** Labb 3 start *** */


/* ============================================
   UPPGIFT 1
   ============================================ */

// Importerar Express
const express = require("express");

// Skapar vår serverapplikation
const app = express();

// Gör att servern kan läsa JSON
app.use(express.json());


/* ============================================
   UPPGIFT 2
   ============================================ */

// Hämtar alla uppgifter
app.get("/tasks", (req, res) => {

    // Returnerar hela arrayen
    res.status(200).json(tasks);

});


/* ============================================
   UPPGIFT 3
   ============================================ */

// Skapar en ny uppgift
app.post("/tasks", (req, res) => {

    // Hämtar title och dueDate från användaren
    const { title, dueDate } = req.body;

    // Kontrollerar att title finns
    if (!title) {

        return res.status(422).json({
            error: "Title saknas"
        });

    }

    // Skapar ett nytt uppgiftsobjekt
    const newTask = {

        // Genererar ett unikt ID
        id: nextId(),

        // Uppgiftens namn
        title: title,

        // Uppgiftens datum
        dueDate: dueDate,

        // En ny uppgift är inte färdig
        done: false

    };

    // Sparar uppgiften i tasks-arrayen
    tasks.push(newTask);

    // Returnerar den nya uppgiften
    res.status(201).json(newTask);

});


/* ============================================
   UPPGIFT 4
   ============================================ */

// Hämtar en specifik uppgift
app.get("/tasks/:id", (req, res) => {

    // Hämtar ID från URL:en
    const id = req.params.id;

    // Söker efter rätt uppgift
    const task = tasks.find(task => task.id === id);

    // Om uppgiften inte hittas
    if (!task) {

        return res.status(404).json({
            error: "Uppgiften finns inte"
        });

    }

    // Skickar tillbaka uppgiften
    res.status(200).json(task);

});


/* ============================================
   STARTA SERVERN
   ============================================ */

// Startar servern på porten PORT
app.listen(PORT, () => {

    console.log(`Servern körs på port ${PORT}`);
    console.log('Matteos server funkar!');
});