import { Request, Response } from "express";
import prisma from "../db";
import { Role } from "@prisma/client";


export const AllStudents = async (req: Request, res: Response) => {
    try {
        const allStudents = await prisma.user.findMany({
            where: {
                role: Role.STUDENT
            }
        });

        res.status(200).json({
            message: "All students data fetched",
            allStudents
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error
        });  
    }
};

export const EditStudents = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "User id is required",
      });
    }

    const updatedUser = await prisma.user.update({
      where: {
        id: Number(id), 
      },
      data: {
        name,
        email,
      },
    });

    res.status(200).json({
      message: "Successfully updated student details",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong",
      error: error,
    });
  }
};



export const DeleteStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "User id is required",
      });
    }

    await prisma.user.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong",
      error: error,
    });
  }
};

