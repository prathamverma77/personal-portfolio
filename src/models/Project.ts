import mongoose, {Schema, Document, Model} from 'mongoose';

export interface IProject extends Document {
    title: string;
    subtitle: string;
    description: string;
    highlights?: string[];
    tags: string[];
    githubUrl?: string;
    liveUrl: string;
    featured?: boolean;
    order: number;
    createdAt: Date;
    updatedAt: Date;

}



const ProjectSchema: Schema<IProject> = new Schema(
    {
        title:{
            type: String,
            required: true,
            trim: true
        },
        subtitle: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        highlights: {
            type: [String],
            default: []
        },
        tags: {
            type: [String],
            required: true
        },
        githubUrl: {
            type: String,
            required: true,
            trim: true
        },
        liveUrl: {
            type: String,
            required: true,
            trim: true
        },
        featured: {
            type: Boolean,
            default: false
        },
        order: {
            type: Number,
            default: 0,
            index: true
        },

    },
    {timestamps: true}
);


const Project: Model<IProject> = mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);

export default Project;