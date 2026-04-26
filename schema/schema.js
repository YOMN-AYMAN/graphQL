import {GraphQLObjectType, GraphQLSchema, GraphQLString, GraphQLInt, GraphQLList, GraphQLID
} from "graphql"

import { User } from "../models/user.model.js"

const UserType = new GraphQLObjectType({
    name: "User",
    fields: {
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        email: { type: GraphQLString },
        age: { type: GraphQLInt }
    }
})

const query = new GraphQLObjectType({
    name: "query",
    fields: {
        users: {
            type: new GraphQLList(UserType),
            resolve() {
                return User.find();
            }
        },

        user: {
            type: UserType,
            args: { id: { type: GraphQLID } },
            resolve(parent, args) {
                return User.findById(args.id)
            }
        }
    }
})


const Mutation = new GraphQLObjectType({
    name: "Mutation",
    fields: {

        addUser: {
            type: UserType,
            args: {
                name: { type: GraphQLString },
                email: { type: GraphQLString },
                age: { type: GraphQLInt }
            },
            async resolve(parent, args) {
                const user = await User.create(args)
                return user
            }
        },

        updateUser: {
            type: UserType,
            args: {
                id: { type: GraphQLID },
                name: { type: GraphQLString },
                email: { type: GraphQLString },
                age: { type: GraphQLInt }
            },
            async resolve(parent, args) {
                return await User.findByIdAndUpdate(
                    args.id,{name: args.name, email: args.email, age: args.age},{ new: true }
                )
            }
        },

        deleteUser: {
            type: UserType,
            args: {
                id: { type: GraphQLID }
            },
            async resolve(parent, args) {
                return await User.findByIdAndDelete(args.id)
            }
        }
    }
})


export const schema = new GraphQLSchema({
    query: query,
    mutation: Mutation
})