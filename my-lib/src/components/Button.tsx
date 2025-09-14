import type { ButtonProps } from './types/buttonTypes.js';
import styled from '@emotion/styled';

const StyledButton = styled.button`
    padding: 8px 16px;
    border-radius: 4px;
    border: none;
    background-color: #007bff;
    color: white;
    cursor: pointer;
    font-size: 14px;

    &:hover {
        background-color: #0056b3;
    }
`;

export const Button = ({label, onClick}: ButtonProps) => {
    return <StyledButton onClick={onClick}>{label}</StyledButton>;
};

