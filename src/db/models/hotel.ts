import { Model, InferAttributes, InferCreationAttributes, CreationOptional } from 'sequelize';
import sequelize from './sequelize';

class Hotel extends Model<InferAttributes<Hotel>, InferCreationAttributes<Hotel>> {
    declare id: CreationOptional<number>;
    declare name: string;
    declare address: string;
    declare rating?: number;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
    declare hotel_type?: string;
}

Hotel.init({
    id: {
        type: "INTEGER",
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: "STRING",
        allowNull: false,
    },
    address: {
        type: "STRING",
        allowNull: false,
    },
    rating: {
        type: "FLOAT",
        defaultValue: null,
    },
    createdAt: {
        type: "DATE",
        defaultValue: new Date(),
    },
    updatedAt: {    
        type: "DATE",
        defaultValue: new Date(),
    },
    hotel_type: {
        type: "STRING",
        allowNull: true,
    }
}, {
    tableName: 'hotels',
    sequelize: sequelize,
    underscored: true,
    timestamps: true,
    
});

export default Hotel;