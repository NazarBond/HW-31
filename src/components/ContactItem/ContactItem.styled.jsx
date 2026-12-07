import styled from 'styled-components';

export const Item = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  background-color: #ffffff;
`;

export const Info = styled.span`
  font-size: 15px;
  color: #1f2937;
`;

export const DeleteButton = styled.button`
  padding: 4px 10px;
  border: 1px solid #ef4444;
  border-radius: 4px;
  background-color: transparent;
  color: #ef4444;
  font-size: 13px;
  cursor: pointer;

  &:hover {
    background-color: #ef4444;
    color: #ffffff;
  }
`;
