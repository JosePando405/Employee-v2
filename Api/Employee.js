import express from "express";
const router = express.Router();
export default router;

import employees from "#db/employees";

router.route("/employees").get((req, res) => {return res.send(employees)})

router.route("/").get((req, res) => {res.send(employees)}).post(( req, res ) => {
        const { name } = req.body;

        const lastEmployee = employees[employees.length - 1]

        let id = lastEmployee.id;

        id++;

        const obj = {
            id,
            name,
        };

        employees.push(obj);

        res.send(obj)
    })
    router.route("/random").get((req, res) => {
        const randomIndex = Math.floor(Math.random() * employees.length);
        res.send(employees[randomIndex]);
    })

    router.route("/employees/:id").get((req, res) => {
        const { id } = req.params;

        if (!employee) {
            return res.status(404).send("Employee not found");
        }

         res.send(employee);
    })