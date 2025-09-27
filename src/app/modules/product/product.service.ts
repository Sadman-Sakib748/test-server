import mongoose from "mongoose";
import { paginateAndSort } from "../../utils/paginateAndSort";
import { productModel } from "./product.model";
import { IProduct } from "./product.interface";

//Create a product into database
const createProductService = async (productData: IProduct) => {
  const dataToSave = { ...productData };
  const result = await productModel.create(dataToSave);
  return result;
};

// Get all product with optional pagination
const getAllProductService = async (
  page?: number,
  limit?: number,
  searchText?: string,
  searchFields?: string[]
) => {
  let results;

  if (page && limit) {
    const query = productModel.find();

    const result = await paginateAndSort(
      query,
      page,
      limit,
      searchText,
      searchFields
    );

    return result;
  } else {
    results = await productModel.find().sort({ createdAt: -1 }).exec();

    return {
      results,
    };
  }
};

//Get single product
const getSingleProductService = async (productId: number | string) => {
  const queryId =
    typeof productId === "string"
      ? new mongoose.Types.ObjectId(productId)
      : productId;

  const result = await productModel.findById(queryId).exec();

  if (!result) {
    throw new Error("Product not found");
  }

  return result;
};

//Update single product
const updateSingleProductService = async (
  productId: string | number,
  productData: IProduct
) => {
  const queryId =
    typeof productId === "string"
      ? new mongoose.Types.ObjectId(productId)
      : productId;

  const result = await productModel
    .findByIdAndUpdate(
      queryId,
      { $set: productData },
      { new: true, runValidators: true }
    )
    .exec();

  if (!result) {
    throw new Error("Product not found");
  }

  return result;
};

//Delete single product
const deleteSingleProductService = async (productId: string | number) => {
  const queryId =
    typeof productId === "string"
      ? new mongoose.Types.ObjectId(productId)
      : productId;

  const result = await productModel.findByIdAndDelete(queryId).exec();

  if (!result) {
    throw new Error("Product not found");
  }

  return result;
};

//Delete many product
const deleteManyProductService = async (productIds: (string | number)[]) => {
  const queryIds = productIds.map((id) => {
    if (typeof id === "string" && mongoose.Types.ObjectId.isValid(id)) {
      return new mongoose.Types.ObjectId(id);
    } else if (typeof id === "number") {
      return id;
    } else {
      throw new Error(`Invalid ID format: ${id}`);
    }
  });

  const result = await productModel
    .deleteMany({ _id: { $in: queryIds } })
    .exec();

  return result;
};

export const productServices = {
  createProductService,
  getAllProductService,
  getSingleProductService,
  updateSingleProductService,
  deleteSingleProductService,
  deleteManyProductService,
};
