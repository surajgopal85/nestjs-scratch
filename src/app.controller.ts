import { Controller, Get } from '@nestjs/common';

// decorators use @ symbol
// Controller decorator is used to define a controller
// allows nest to inject dependencies into the controller
// the class name is the name of the controller
// the class is a class that is used to handle the request, response, and errors


// /app is the base route for the controller - all routes defined in appcontroller autoprefixed with app
@Controller('/app')
export class AppController {
    // signifies that the method is a GET request
    @Get()
    getRooteRoute() {
        return 'Hello World';
    }

    // route = /app/bye
    @Get('/bye')
    getByeRoute() {
        return 'GoodBye Cruel World';
    }
}