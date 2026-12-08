import { UserRepository } from '../repositories/userRepository';
import { NotFoundError, ValidationError } from '../errors/AppErrors';
import User from '../models/User';

export class UserService {
    // Private instance of UserRepository to handle database operations
    private userRepository: UserRepository;

    // Constructor to initialize the UserService with a UserRepository instance
    constructor(userRepository: UserRepository) {
        this.userRepository = userRepository;
    }

    // Method to get all users
    async getAllUsers(): Promise<User[]> {
        // Return all users by calling the findAll method of the UserRepository
        return this.userRepository.findAll();
    }

    // Method to get a user by their ID
    async getUserById(id: number): Promise<User> {
        /**
         * Find the user by their ID using the UserRepository.
         * If the user is not found, throw a NotFoundError.
         */
        const user = await this.userRepository.findById(id);
        
        // If the user is not found, throw a NotFoundError
        if (!user) {
            throw new NotFoundError(`User with ID ${id} not found`);
        }
        
        return user;
    }

    // Method to create a new user
    async createUser(data: { name: string; email: string; role?: string }): Promise<User> {
        // Validate the input data before creating a new user
        if (!data.name || !data.email) {
            throw new ValidationError('Name and email are required');
        }
        
        return this.userRepository.create(data);
    }

    // Method to update a user
    async updateUser(id: number, data: { name?: string; email?: string; role?: string }): Promise<User> {
        /**
         * Update the user by their ID using the UserRepository.
         * If the user is not found, throw a NotFoundError.
         */
        const user = await this.userRepository.update(id, data);
        
        // If the user is not found, throw a NotFoundError
        if (!user) {
            throw new NotFoundError(`User with ID ${id} not found`);
        }
        
        return user;
    }

    // Method to delete a user
    async deleteUser(id: number): Promise<boolean> {
        /**
         * Delete the user by their ID using the UserRepository.
         * If the user is not found, throw a NotFoundError.
         */
        const result = await this.userRepository.delete(id);
        
        // If the user is not found, throw a NotFoundError
        if (!result) {
            throw new NotFoundError(`User with ID ${id} not found`);
        }
        
        return result;
    }

}