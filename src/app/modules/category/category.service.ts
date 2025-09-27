import mongoose from "mongoose";
import { paginateAndSort } from "../../utils/paginateAndSort";
import { categoryModel } from "./category.model";
import { ICategory } from "./category.interface";

//Create a category into database
const createCategoryService = async (categoryData: ICategory) => {
  const dataToSave = { ...categoryData };
  const result = await categoryModel.create(dataToSave);
  return result;
};

// Get all category with optional pagination
const getAllCategoryService = async (
  page?: number,
  limit?: number,
  searchText?: string,
  searchFields?: string[]
) => {
  let results;

  if (page && limit) {
    const query = categoryModel.find();

    const result = await paginateAndSort(
      query,
      page,
      limit,
      searchText,
      searchFields
    );

    return result;
  } else {
    results = await categoryModel.find().sort({ createdAt: -1 }).exec();

    return {
      results,
    };
  }
};

//Get single category
const getSingleCategoryService = async (categoryId: number | string) => {
  const queryId =
    typeof categoryId === "string"
      ? new mongoose.Types.ObjectId(categoryId)
      : categoryId;

  const result = await categoryModel.findById(queryId).exec();

  if (!result) {
    throw new Error("Category not found");
  }

  return result;
};

//Update single category
const updateSingleCategoryService = async (
  categoryId: string | number,
  categoryData: ICategory
) => {
  const queryId =
    typeof categoryId === "string"
      ? new mongoose.Types.ObjectId(categoryId)
      : categoryId;

  const result = await categoryModel
    .findByIdAndUpdate(
      queryId,
      { $set: categoryData },
      { new: true, runValidators: true }
    )
    .exec();

  if (!result) {
    throw new Error("Category not found");
  }

  return result;
};

//Delete single category
const deleteSingleCategoryService = async (categoryId: string | number) => {
  const queryId =
    typeof categoryId === "string"
      ? new mongoose.Types.ObjectId(categoryId)
      : categoryId;

  const result = await categoryModel.findByIdAndDelete(queryId).exec();

  if (!result) {
    throw new Error("Category not found");
  }

  return result;
};

//Delete many category
const deleteManyCategoryService = async (categoryIds: (string | number)[]) => {
  const queryIds = categoryIds.map((id) => {
    if (typeof id === "string" && mongoose.Types.ObjectId.isValid(id)) {
      return new mongoose.Types.ObjectId(id);
    } else if (typeof id === "number") {
      return id;
    } else {
      throw new Error(`Invalid ID format: ${id}`);
    }
  });

  const result = await categoryModel
    .deleteMany({ _id: { $in: queryIds } })
    .exec();

  return result;
};

export const categoryServices = {
  createCategoryService,
  getAllCategoryService,
  getSingleCategoryService,
  updateSingleCategoryService,
  deleteSingleCategoryService,
  deleteManyCategoryService,
};
