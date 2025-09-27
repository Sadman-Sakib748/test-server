import { NextFunction, Request, Response } from "express";
import { categoryServices } from "./category.service";

const createCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = req.body;

    const formData = {
      ...data,
    };

    const result = await categoryServices.createCategoryService(formData);

    res.status(200).json({
      success: true,
      message: "Category Created Successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

const getAllCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { page, limit } = req.query;

    const pageNumber = page ? parseInt(page as string, 10) : undefined;
    const pageSize = limit ? parseInt(limit as string, 10) : undefined;

    const searchText = req.query.searchText as string | undefined;

    const searchFields = ["email"];

    const result = await categoryServices.getAllCategoryService(
      pageNumber,
      pageSize,
      searchText,
      searchFields
    );

    res.status(200).json({
      success: true,
      message: "Categorys Fetched Successfully!",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

//Get single Category data
const getSingleCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { categoryId } = req.params;
    const result = await categoryServices.getSingleCategoryService(categoryId);
    res.status(200).json({
      success: true,
      message: "Category Fetched Successfully!",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

//Update single Category controller
const updateSingleCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { categoryId } = req.params;
    const data = req.body;

    const categoryData = {
      ...data,
    };

    const result = await categoryServices.updateSingleCategoryService(
      categoryId,
      categoryData
    );

    res.status(200).json({
      success: true,
      message: "Category Updated Successfully!",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

//Delete single Category controller
const deleteSingleCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { categoryId } = req.params;
    await categoryServices.deleteSingleCategoryService(categoryId);
    res.status(200).json({
      success: true,
      message: "Category Deleted Successfully!",
      data: null,
    });
  } catch (error: any) {
    next(error);
  }
};

//Delete many Category controller
const deleteManyCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const categoryIds = req.body;

    if (!Array.isArray(categoryIds) || categoryIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid or empty Category IDs array provided",
        data: null,
      });
    }

    const result = await categoryServices.deleteManyCategoryService(
      categoryIds
    );

    res.status(200).json({
      success: true,
      message: `Bulk Category Delete Successful! Deleted ${result.deletedCount} Category.`,
      data: null,
    });
  } catch (error: any) {
    next(error);
  }
};

export const categoryControllers = {
  createCategoryController,
  getAllCategoryController,
  getSingleCategoryController,
  updateSingleCategoryController,
  deleteSingleCategoryController,
  deleteManyCategoryController,
};
