import {
  Photo,
  Body,
  DirectoryItemContainer,
} from './directory-item.styles';

import { Collection } from '../../data/collections';
import { optimizeImage } from '../../utils/format.utils';

type DirectoryItemProps = {
  collection: Collection;
  isActive: boolean;
};

const DirectoryItem = ({
  collection,
  isActive,
}: DirectoryItemProps) => {
  const { imageUrl, title, route, color } = collection;

  return (
    <DirectoryItemContainer
      to={route}
      $color={color}
      aria-hidden={!isActive}
      tabIndex={isActive ? 0 : -1}
    >
      <Photo src={optimizeImage(imageUrl, 1400)} alt="" />
      <Body>
        <h2>{title}</h2>
        <span>Shop the collection</span>
      </Body>
    </DirectoryItemContainer>
  );
};

export default DirectoryItem;
