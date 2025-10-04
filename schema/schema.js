import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLID,
  GraphQLList,
  GraphQLString,
  GraphQLInt,
} from "graphql";

import { UserType, CompanyType } from "./types.js";
import {User,Company} from "../database/models.js";

// ======================= QUERIES =======================
const QueryType = new GraphQLObjectType({
  name: "QueryType",
  fields: () => ({
    // Fetch single user by id
    getUser: {
      type: UserType,
      args: { id: { type: GraphQLID } },
      resolve: async (parent, { id }) => {
        return await User.findById(id);
      },
    },

    // Fetch all users
    getUsers: {
      type: new GraphQLList(UserType),
      resolve: async () => {
        return await User.find();
      },
    },

    // Fetch single company by id
    getCompany: {
      type: CompanyType,
      args: { id: { type: GraphQLID } },
      resolve: async (parent, { id }) => {
        return await Company.findById(id);
      },
    },

    // Fetch all companies
    getCompanies: {
      type: new GraphQLList(CompanyType),
      resolve: async () => {
        return await Company.find();
      },
    },
  }),
});

// ======================= MUTATIONS =======================
const MutationType = new GraphQLObjectType({
  name: "MutationType",
  fields: () => ({
    // ---------- USER ----------
    createUser: {
      type: UserType,
      args: {
        firstName: { type: GraphQLString },
        age: { type: GraphQLInt },
        companyId: { type: GraphQLID },
      },
      resolve: async (parent, args) => {
        const newUser = new User(args);
        return await newUser.save();
      },
    },
    modifyUser: {
      type: UserType,
      args: {
        id: { type: GraphQLID },
        firstName: { type: GraphQLString },
        age: { type: GraphQLInt },
        companyId: { type: GraphQLID },
      },
      resolve: async (parent, args) => {
        return await User.findByIdAndUpdate(args.id, args, { new: true });
      },
    },
    removeUser: {
      type: UserType,
      args: { id: { type: GraphQLID } },
      resolve: async (parent, { id }) => {
        return await User.findByIdAndDelete(id);
      },
    },

    // ---------- COMPANY ----------
    createCompany: {
      type: CompanyType,
      args: {
        name: { type: GraphQLString },
        slogan: { type: GraphQLString },
      },
      resolve: async (parent, args) => {
        const newCompany = new Company(args);
        return await newCompany.save();
      },
    },
    modifyCompany: {
      type: CompanyType,
      args: {
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        slogan: { type: GraphQLString },
      },
      resolve: async (parent, args) => {
        return await Company.findByIdAndUpdate(args.id, args, { new: true });
      },
    },
    removeCompany: {
      type: CompanyType,
      args: { id: { type: GraphQLID } },
      resolve: async (parent, { id }) => {
        return await Company.findByIdAndDelete(id);
      },
    },
  }),
});

// ======================= EXPORT =======================
export const schema = new GraphQLSchema({
  query: QueryType,
  mutation: MutationType,
});
