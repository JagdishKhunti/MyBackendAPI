import User from '../models/User';

// Define the IUserRepository interface to specify the methods that the UserRepository class should implement
export interface IUserRepository {
    // Method to find all users
    findAll(): Promise<User[]>;
    
    // Method to find a user by their ID
    findById(id: number): Promise<User | null>;
    
    // Method to create a new user
    create(data: { name: string; email: string; role?: string }): Promise<User>;
    
    // Method to update a user
    update(id: number, data: { name?: string; email?: string; role?: string }): Promise<User | null>;
    
    // Method to delete a user
    delete(id: number): Promise<boolean>;
}

export class UserRepository implements IUserRepository {
    // Method to find all users
    async findAll(): Promise<User[]> {
        return User.findAll();
    }

    // Method to find a user by their ID
    async findById(id: number): Promise<User | null> {
        return User.findByPk(id);
    }

    // Method to create a new user
    async create(data: { name: string; email: string; role?: string }): Promise<User> {
        return User.create(data);
    }

    // Method to update a user
    async update(id: number, data: { name?: string; email?: string; role?: string }): Promise<User | null> {
        /** Find the user by their ID */
        const user = await User.findByPk(id);
        if (!user) {
            return null;
        }
        return user.update(data);
    }

    // Method to delete a user
    async delete(id: number): Promise<boolean> {
        /** Find the user by their ID */
        const user = await User.findByPk(id);
        if (user) {
            await user.destroy();
            return true;
        }
        return false;
    }
}